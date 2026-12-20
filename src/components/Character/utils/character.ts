import * as THREE from "three";
import { DRACOLoader, GLTF, GLTFLoader } from "three-stdlib";
import { setCharTimeline, setAllTimeline } from "../../utils/GsapScroll";
import { decryptFile } from "./decrypt";

const setCharacter = (
  renderer: THREE.WebGLRenderer,
  scene: THREE.Scene,
  camera: THREE.PerspectiveCamera
) => {
  const loader = new GLTFLoader();
  const dracoLoader = new DRACOLoader();
  dracoLoader.setDecoderPath("/draco/");
  loader.setDRACOLoader(dracoLoader);

  const loadCharacter = () => {
    return new Promise<GLTF | null>(async (resolve, reject) => {
      try {
        const encryptedBlob = await decryptFile(
          "/models/character.enc",
          "Character3D#@"
        );
        const blobUrl = URL.createObjectURL(new Blob([encryptedBlob]));

        let character: THREE.Object3D;
        loader.load(
          blobUrl,
          async (gltf) => {
            character = gltf.scene;
            await renderer.compileAsync(character, camera, scene);
            character.traverse((child: any) => {
              if (child.isMesh) {
                const mesh = child as THREE.Mesh;
                child.castShadow = true;
                child.receiveShadow = true;
                mesh.frustumCulled = true;

                // Tastefully tint outfit & desk surfaces to match the obsidian-violet theme
                const name = (mesh.name || "").toLowerCase();
                if (mesh.material && !Array.isArray(mesh.material)) {
                  const mat = mesh.material.clone() as THREE.MeshStandardMaterial;
                  if (name.includes("shirt") || name.includes("hoodie") || name.includes("torso") || name.includes("cloth")) {
                    mat.color.set("#2c2046");
                    mat.roughness = 0.78;
                  } else if (name.includes("pant") || name.includes("trouser") || name.includes("leg")) {
                    mat.color.set("#161224");
                  } else if (name.includes("shoe") || name.includes("sneaker")) {
                    mat.color.set("#4a3673");
                  } else if (name.includes("desk") || name.includes("table") || name.includes("chair")) {
                    mat.color.set("#1c1726");
                  } else if (name.includes("key") || name.includes("keyboard")) {
                    mat.color.set("#2a2238");
                  }
                  mesh.material = mat;
                }
              }
            });
            resolve(gltf);
            setCharTimeline(character, camera);
            setAllTimeline();
            character!.getObjectByName("footR")!.position.y = 3.36;
            character!.getObjectByName("footL")!.position.y = 3.36;
            dracoLoader.dispose();
          },
          undefined,
          (error) => {
            console.error("Error loading GLTF model:", error);
            reject(error);
          }
        );
      } catch (err) {
        reject(err);
        console.error(err);
      }
    });
  };

  return { loadCharacter };
};

export default setCharacter;
