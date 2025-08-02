// import { useMemo } from 'react';
// import { Line2 } from '@react-three/drei';
// import * as THREE from 'three';

// function ThickEdgesBox() {
//   const points = useMemo(() => {
//     const box = new THREE.BoxGeometry(0.5, 3, 0.5);
//     const edges = new THREE.EdgesGeometry(box);
//     const posArray = edges.attributes.position.array;
//     const verts: THREE.Vector3[] = [];

//     for (let i = 0; i < posArray.length; i += 3) {
//       verts.push(new THREE.Vector3(posArray[i], posArray[i + 1], posArray[i + 2]));
//     }

//     return verts;
//   }, []);

//   return (
//     <Line2
//       points={points}
//       color="lightgreen"
//       lineWidth={2} // ✔️ this will work!
//       dashed={false}
//       renderOrder={1}
//     />
//   );
// }
// export default  ThickEdgesBox ; 