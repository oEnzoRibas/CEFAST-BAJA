import {
  BoxGeometry,
  CylinderGeometry,
  Group,
  Mesh,
  MeshStandardMaterial,
  Vector3,
} from "three";

// Stylized geometry for navigation and camera testing. A future GLB can supply the same Group.
export function createConceptModel() {
  const model = new Group();
  const blue = new MeshStandardMaterial({ color: 0x2370ae, roughness: 0.45 });
  const steel = new MeshStandardMaterial({
    color: 0xdce3ea,
    metalness: 0.5,
    roughness: 0.35,
  });
  const black = new MeshStandardMaterial({ color: 0x171b20, roughness: 0.95 });
  const red = new MeshStandardMaterial({ color: 0xed1c24, roughness: 0.6 });

  function box(
    size: [number, number, number],
    at: [number, number, number],
    material: MeshStandardMaterial,
  ) {
    const mesh = new Mesh(new BoxGeometry(...size), material);
    mesh.position.set(...at);
    model.add(mesh);
  }

  function tube(
    from: [number, number, number],
    to: [number, number, number],
    radius = 0.045,
    material = steel,
  ) {
    const a = new Vector3(...from);
    const b = new Vector3(...to);
    const axis = b.clone().sub(a);
    const mesh = new Mesh(
      new CylinderGeometry(radius, radius, axis.length(), 10),
      material,
    );
    mesh.position.copy(a).addScaledVector(axis, 0.5);
    mesh.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), axis.normalize());
    model.add(mesh);
  }

  box([1.4, 0.22, 2.6], [0, 0.5, 0], blue);
  box([0.95, 0.36, 0.65], [0, 0.73, 0.95], blue);
  box([0.55, 0.22, 0.52], [0, 0.72, -0.15], black);
  box([0.53, 0.55, 0.15], [0, 0.95, -0.43], black);

  for (const x of [-0.68, 0.68]) {
    tube([x, 0.58, 1.25], [x, 1.78, -0.12]);
    tube([x, 1.78, -0.12], [x, 1.78, -0.65]);
    tube([x, 1.78, -0.65], [x, 0.58, -1.25]);
    tube([x, 0.58, -1.25], [x, 0.58, 1.25]);
    tube([x, 1.78, -0.12], [x, 0.58, -1.25]);
    for (const z of [-1.05, 1.05]) {
      const wheel = new Mesh(new CylinderGeometry(0.39, 0.39, 0.3, 24), black);
      const rim = new Mesh(new CylinderGeometry(0.22, 0.22, 0.32, 20), steel);
      for (const part of [wheel, rim]) {
        part.rotation.z = Math.PI / 2;
        part.position.set(x * 1.54, 0.39, z);
        model.add(part);
      }
      tube([x, 0.5, z], [x * 1.54, 0.39, z]);
      tube([x * 0.82, 0.85, z * 0.77], [x * 1.45, 0.39, z], 0.055, red);
    }
  }

  for (const [y, z] of [
    [1.78, -0.12],
    [1.78, -0.65],
    [0.58, 1.25],
    [0.58, -1.25],
  ]) {
    tube([-0.68, y, z], [0.68, y, z]);
  }
  return model;
}
