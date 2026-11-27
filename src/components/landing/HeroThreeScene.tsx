import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { useReducedMotion } from "framer-motion";
import type { BusinessSector } from "./LandingHero";

interface HeroThreeSceneProps {
  activeSector: BusinessSector;
  scrollProgressRef: React.MutableRefObject<number>;
}

const SECTOR_ACCENTS: Record<BusinessSector, number> = {
  restaurant: 0xff6b00,
  ecommerce: 0xa855f7,
  hotel: 0x0ea5e9,
};

/**
 * Helper to create a smooth rounded tablet or smartphone with emissive UI bars.
 */
function createDeviceMesh(
  width: number,
  height: number,
  depth: number,
  accentHex: number,
  secondaryHex: number
): THREE.Group {
  const group = new THREE.Group();

  const bodyMat = new THREE.MeshStandardMaterial({
    color: 0x121215,
    metalness: 0.78,
    roughness: 0.25,
  });
  const body = new THREE.Mesh(new THREE.BoxGeometry(width, height, depth), bodyMat);
  group.add(body);

  const screenMat = new THREE.MeshStandardMaterial({
    color: 0x09090b,
    emissive: 0x141418,
    emissiveIntensity: 0.5,
    roughness: 0.15,
  });
  const screen = new THREE.Mesh(
    new THREE.PlaneGeometry(width * 0.86, height * 0.86),
    screenMat
  );
  screen.position.z = depth * 0.52;
  group.add(screen);

  const bar1Mat = new THREE.MeshStandardMaterial({
    color: accentHex,
    emissive: accentHex,
    emissiveIntensity: 1.4,
  });
  const bar1 = new THREE.Mesh(
    new THREE.BoxGeometry(width * 0.64, height * 0.14, 0.008),
    bar1Mat
  );
  bar1.position.set(0, height * 0.22, depth * 0.54);
  group.add(bar1);

  const bar2Mat = new THREE.MeshStandardMaterial({
    color: secondaryHex,
    emissive: secondaryHex,
    emissiveIntensity: 1.2,
  });
  const bar2 = new THREE.Mesh(
    new THREE.BoxGeometry(width * 0.52, height * 0.1, 0.008),
    bar2Mat
  );
  bar2.position.set(-width * 0.06, 0, depth * 0.54);
  group.add(bar2);

  const bar3 = new THREE.Mesh(
    new THREE.BoxGeometry(width * 0.64, height * 0.1, 0.008),
    bar2Mat
  );
  bar3.position.set(0, -height * 0.2, depth * 0.54);
  group.add(bar3);

  return group;
}

/**
 * Shared sculpted head with glossy eyes, catchlights, brows, nose, and smile.
 */
function createSculptedHead(skinColor: number, smileColor = 0x2a140c): THREE.Group {
  const headGroup = new THREE.Group();

  const skinMat = new THREE.MeshPhysicalMaterial({
    color: skinColor,
    roughness: 0.52,
    metalness: 0.02,
    clearcoat: 0.12,
    clearcoatRoughness: 0.6,
  });

  // Neck
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.098, 0.16, 24), skinMat);
  neck.position.y = -0.22;
  headGroup.add(neck);

  // Smooth sculpted head sphere
  const cranium = new THREE.Mesh(new THREE.SphereGeometry(0.225, 36, 32), skinMat);
  cranium.scale.set(0.95, 1.06, 0.96);
  headGroup.add(cranium);

  // Subtle nose
  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.032, 18, 18), skinMat);
  nose.scale.set(0.9, 1.15, 1.1);
  nose.position.set(0, -0.02, 0.215);
  headGroup.add(nose);

  // Glossy expressive eyes + white catchlights
  const eyeMat = new THREE.MeshPhysicalMaterial({
    color: 0x110c09,
    roughness: 0.08,
    clearcoat: 1,
    clearcoatRoughness: 0.05,
  });
  const catchMat = new THREE.MeshBasicMaterial({ color: 0xffffff });

  [-0.078, 0.078].forEach((ex) => {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.028, 20, 20), eyeMat);
    eye.position.set(ex, 0.035, 0.195);
    headGroup.add(eye);

    const glint = new THREE.Mesh(new THREE.SphereGeometry(0.0085, 10, 10), catchMat);
    glint.position.set(ex - 0.009, 0.045, 0.218);
    headGroup.add(glint);
  });

  // Smile arc
  const smileMat = new THREE.MeshStandardMaterial({ color: smileColor, roughness: 0.5 });
  const smile = new THREE.Mesh(
    new THREE.TorusGeometry(0.055, 0.009, 12, 24, Math.PI * 0.78),
    smileMat
  );
  smile.position.set(0, -0.068, 0.195);
  smile.rotation.z = Math.PI * 1.11;
  headGroup.add(smile);

  return headGroup;
}

/**
 * Shared full-body legs + shoes foundation standing cleanly on y = 0.
 */
function createLegsAndShoes(
  trouserColor: number,
  shoeColor: number,
  soleColor?: number
): THREE.Group {
  const legsGroup = new THREE.Group();

  const trouserMat = new THREE.MeshStandardMaterial({
    color: trouserColor,
    roughness: 0.72,
    metalness: 0.06,
  });
  const shoeMat = new THREE.MeshPhysicalMaterial({
    color: shoeColor,
    roughness: 0.3,
    metalness: 0.15,
    clearcoat: 0.35,
  });
  const soleMat = soleColor
    ? new THREE.MeshStandardMaterial({ color: soleColor, roughness: 0.55 })
    : shoeMat;

  [-0.12, 0.12].forEach((lx) => {
    // Leg capsule
    const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.088, 0.68, 12, 24), trouserMat);
    leg.position.set(lx, 0.48, 0);
    legsGroup.add(leg);

    // Sculpted shoe
    const shoe = new THREE.Mesh(new THREE.SphereGeometry(0.095, 24, 20), shoeMat);
    shoe.scale.set(0.95, 0.56, 1.55);
    shoe.position.set(lx, 0.062, 0.045);
    legsGroup.add(shoe);

    // Shoe sole rim
    const sole = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.094, 0.025, 24), soleMat);
    sole.scale.set(0.95, 1, 1.52);
    sole.position.set(lx, 0.015, 0.045);
    legsGroup.add(sole);
  });

  return legsGroup;
}

/**
 * 1. Chef Aminata — Restauratrice 3D complète (foulard orange, tablier lathed, tablette & cuillère).
 */
function buildChefAminata(): { root: THREE.Group; orbitProp: THREE.Group } {
  const root = new THREE.Group();

  // Legs & dark chef shoes
  root.add(createLegsAndShoes(0x18181b, 0x111113));

  // Sculpted Chef Tunic (LatheGeometry)
  const tunicMat = new THREE.MeshStandardMaterial({
    color: 0x1f1e22,
    roughness: 0.62,
    metalness: 0.08,
  });
  const tunicPoints = [
    new THREE.Vector2(0.01, 0.85),
    new THREE.Vector2(0.24, 0.85),
    new THREE.Vector2(0.21, 1.15),
    new THREE.Vector2(0.26, 1.48),
    new THREE.Vector2(0.14, 1.62),
    new THREE.Vector2(0.01, 1.62),
  ];
  const tunic = new THREE.Mesh(new THREE.LatheGeometry(tunicPoints, 32), tunicMat);
  tunic.scale.set(1, 1, 0.72);
  root.add(tunic);

  // Flared Warm Orange Chef Apron (LatheGeometry)
  const apronMat = new THREE.MeshStandardMaterial({
    color: 0xff6b00,
    roughness: 0.48,
    metalness: 0.05,
  });
  const apronPoints = [
    new THREE.Vector2(0.27, 0.56),
    new THREE.Vector2(0.24, 0.84),
    new THREE.Vector2(0.215, 1.12),
  ];
  const apron = new THREE.Mesh(
    new THREE.LatheGeometry(apronPoints, 32, -Math.PI * 0.52, Math.PI * 1.04),
    apronMat
  );
  apron.scale.set(1.04, 1, 0.82);
  apron.rotation.y = Math.PI * 0.5;
  root.add(apron);

  // Waist tie sash
  const sash = new THREE.Mesh(new THREE.TorusGeometry(0.215, 0.022, 12, 32), apronMat);
  sash.rotation.x = Math.PI * 0.5;
  sash.scale.set(1.02, 0.76, 1);
  sash.position.y = 1.12;
  root.add(sash);

  // Arms
  const skinMat = new THREE.MeshPhysicalMaterial({ color: 0x6f3e26, roughness: 0.52 });

  // Left arm holding glowing Oresto tablet
  const leftArm = new THREE.Group();
  leftArm.position.set(0.29, 1.46, 0.02);
  const leftSleeve = new THREE.Mesh(new THREE.CapsuleGeometry(0.068, 0.24, 10, 20), tunicMat);
  leftSleeve.position.set(0.04, -0.1, 0.05);
  leftSleeve.rotation.set(-0.45, 0, 0.35);
  leftArm.add(leftSleeve);
  const leftForearm = new THREE.Mesh(new THREE.CapsuleGeometry(0.052, 0.22, 10, 20), skinMat);
  leftForearm.position.set(0.06, -0.22, 0.22);
  leftForearm.rotation.set(1.1, 0, -0.15);
  leftArm.add(leftForearm);

  const tablet = createDeviceMesh(0.26, 0.34, 0.022, 0xff6b00, 0x10b981);
  tablet.position.set(0.07, -0.18, 0.36);
  tablet.rotation.set(-0.4, -0.25, 0);
  leftArm.add(tablet);
  root.add(leftArm);

  // Right arm holding sculpted wooden ladle
  const rightArm = new THREE.Group();
  rightArm.position.set(-0.29, 1.46, 0.02);
  const rightSleeve = new THREE.Mesh(new THREE.CapsuleGeometry(0.068, 0.24, 10, 20), tunicMat);
  rightSleeve.position.set(-0.04, -0.1, 0.03);
  rightSleeve.rotation.set(-0.3, 0, -0.35);
  rightArm.add(rightSleeve);
  const rightForearm = new THREE.Mesh(new THREE.CapsuleGeometry(0.052, 0.22, 10, 20), skinMat);
  rightForearm.position.set(-0.06, -0.24, 0.16);
  rightForearm.rotation.set(0.85, 0, 0.12);
  rightArm.add(rightForearm);

  const woodMat = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.45 });
  const spoonHandle = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.018, 0.44, 14), woodMat);
  spoonHandle.position.set(-0.07, -0.12, 0.28);
  spoonHandle.rotation.set(0.35, 0, -0.25);
  rightArm.add(spoonHandle);
  const spoonBowl = new THREE.Mesh(new THREE.SphereGeometry(0.068, 20, 16), woodMat);
  spoonBowl.scale.set(1, 0.45, 1.25);
  spoonBowl.position.set(-0.01, 0.08, 0.36);
  spoonBowl.rotation.set(0.35, 0, -0.25);
  rightArm.add(spoonBowl);
  root.add(rightArm);

  // Head + Gold Earrings + Sculpted Orange Gele Headwrap
  const head = createSculptedHead(0x73422a);
  head.position.set(0, 1.88, 0.02);

  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xfbbf24,
    metalness: 0.9,
    roughness: 0.18,
  });
  [-0.22, 0.22].forEach((ex) => {
    const hoop = new THREE.Mesh(new THREE.TorusGeometry(0.044, 0.009, 10, 24), goldMat);
    hoop.position.set(ex, -0.05, 0.01);
    hoop.rotation.y = Math.PI * 0.5;
    head.add(hoop);
  });

  // Sculpted Multi-Fold Gele Headwrap
  const geleWrap = new THREE.Mesh(new THREE.SphereGeometry(0.275, 32, 24), apronMat);
  geleWrap.scale.set(1.06, 0.92, 1.04);
  geleWrap.position.set(0, 0.14, -0.03);
  head.add(geleWrap);

  const geleFold1 = new THREE.Mesh(new THREE.TorusGeometry(0.245, 0.055, 16, 36), apronMat);
  geleFold1.position.set(0, 0.11, 0.01);
  geleFold1.rotation.set(Math.PI * 0.42, 0, 0.12);
  head.add(geleFold1);

  const geleKnot = new THREE.Mesh(new THREE.SphereGeometry(0.11, 20, 20), apronMat);
  geleKnot.position.set(0.19, 0.26, -0.02);
  head.add(geleKnot);
  root.add(head);

  // Orbiting 3D Props (Glowing QR Cube + Gold MoMo Coin)
  const orbitProp = new THREE.Group();
  const qrBlock = createDeviceMesh(0.22, 0.22, 0.04, 0xff6b00, 0xffffff);
  qrBlock.position.set(0.88, 1.45, 0.25);
  orbitProp.add(qrBlock);

  const coin = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.032, 28), goldMat);
  coin.rotation.x = Math.PI * 0.5;
  coin.position.set(-0.85, 1.75, -0.2);
  orbitProp.add(coin);
  root.add(orbitProp);

  return { root, orbitProp };
}

/**
 * 2. Koffi — Entrepreneur Boutique & E-Commerce 3D complet (lunettes, blazer, colis & sac shopping).
 */
function buildMerchantKoffi(): { root: THREE.Group; orbitProp: THREE.Group } {
  const root = new THREE.Group();

  // Legs & white-soled sneakers
  root.add(createLegsAndShoes(0x172554, 0x1e293b, 0xf8fafc));

  // Charcoal Tailored Blazer + Dark Tee
  const blazerMat = new THREE.MeshStandardMaterial({
    color: 0x3f3f46,
    roughness: 0.65,
    metalness: 0.08,
  });
  const teeMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.78 });

  const torsoPoints = [
    new THREE.Vector2(0.01, 0.85),
    new THREE.Vector2(0.24, 0.85),
    new THREE.Vector2(0.22, 1.15),
    new THREE.Vector2(0.28, 1.5),
    new THREE.Vector2(0.14, 1.63),
    new THREE.Vector2(0.01, 1.63),
  ];
  const torso = new THREE.Mesh(new THREE.LatheGeometry(torsoPoints, 32), blazerMat);
  torso.scale.set(1, 1, 0.74);
  root.add(torso);

  const teeFront = new THREE.Mesh(new THREE.CapsuleGeometry(0.11, 0.44, 10, 20), teeMat);
  teeFront.position.set(0, 1.28, 0.115);
  teeFront.scale.set(0.95, 1, 0.45);
  root.add(teeFront);

  const skinMat = new THREE.MeshPhysicalMaterial({ color: 0x623620, roughness: 0.52 });

  // Right arm holding smartphone
  const rightArm = new THREE.Group();
  rightArm.position.set(-0.3, 1.48, 0.02);
  const rightSleeve = new THREE.Mesh(new THREE.CapsuleGeometry(0.068, 0.28, 10, 20), blazerMat);
  rightSleeve.position.set(-0.04, -0.14, 0.04);
  rightSleeve.rotation.set(-0.35, 0, -0.28);
  rightArm.add(rightSleeve);
  const rightForearm = new THREE.Mesh(new THREE.CapsuleGeometry(0.05, 0.2, 10, 20), skinMat);
  rightForearm.position.set(-0.06, -0.28, 0.18);
  rightForearm.rotation.set(1.0, 0, 0.12);
  rightArm.add(rightForearm);
  const phone = createDeviceMesh(0.14, 0.25, 0.02, 0xa855f7, 0x10b981);
  phone.position.set(-0.06, -0.24, 0.31);
  phone.rotation.set(-0.4, 0.3, 0);
  rightArm.add(phone);
  root.add(rightArm);

  // Left arm carrying Kraft Parcel + Boutique Shopping Bag
  const leftArm = new THREE.Group();
  leftArm.position.set(0.3, 1.48, 0.02);
  const leftSleeve = new THREE.Mesh(new THREE.CapsuleGeometry(0.068, 0.34, 10, 20), blazerMat);
  leftSleeve.position.set(0.06, -0.18, 0.05);
  leftSleeve.rotation.set(-0.2, 0, 0.22);
  leftArm.add(leftSleeve);

  const parcelMat = new THREE.MeshStandardMaterial({ color: 0xd9a066, roughness: 0.72 });
  const parcel = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.2, 0.22), parcelMat);
  parcel.position.set(0.02, -0.3, 0.18);
  parcel.rotation.set(0.08, 0.25, -0.1);
  leftArm.add(parcel);

  const bagMat = new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.5 });
  const bag = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.28, 0.12), bagMat);
  bag.position.set(0.12, -0.62, 0.08);
  leftArm.add(bag);
  const bagStripe = new THREE.Mesh(
    new THREE.BoxGeometry(0.224, 0.05, 0.124),
    new THREE.MeshStandardMaterial({ color: 0xff6b00, roughness: 0.4 })
  );
  bagStripe.position.set(0.12, -0.56, 0.08);
  leftArm.add(bagStripe);
  const bagHandle = new THREE.Mesh(
    new THREE.TorusGeometry(0.055, 0.008, 8, 18, Math.PI),
    new THREE.MeshStandardMaterial({ color: 0xff6b00 })
  );
  bagHandle.position.set(0.12, -0.47, 0.08);
  leftArm.add(bagHandle);
  root.add(leftArm);

  // Head + Fade Hair + Eyeglasses
  const head = createSculptedHead(0x663822);
  head.position.set(0, 1.9, 0.02);

  const hairMat = new THREE.MeshStandardMaterial({ color: 0x141210, roughness: 0.88 });
  const fadeCap = new THREE.Mesh(
    new THREE.SphereGeometry(0.225, 28, 20, 0, Math.PI * 2, 0, Math.PI * 0.52),
    hairMat
  );
  fadeCap.position.set(0, 0.04, -0.01);
  head.add(fadeCap);

  // Sleek metallic 3D eyeglasses
  const frameMat = new THREE.MeshStandardMaterial({
    color: 0xe4e4e7,
    metalness: 0.85,
    roughness: 0.2,
  });
  [-0.078, 0.078].forEach((gx) => {
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.052, 0.007, 10, 24), frameMat);
    rim.position.set(gx, 0.036, 0.218);
    head.add(rim);
  });
  const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.052, 0.008, 0.008), frameMat);
  bridge.position.set(0, 0.04, 0.22);
  head.add(bridge);
  root.add(head);

  // Orbiting 3D Props (Violet Delivery Ring + Emerald Verified Sphere)
  const orbitProp = new THREE.Group();
  const violetMat = new THREE.MeshStandardMaterial({
    color: 0xa855f7,
    emissive: 0xa855f7,
    emissiveIntensity: 0.65,
    metalness: 0.4,
    roughness: 0.25,
  });
  const tagTorus = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.028, 16, 32), violetMat);
  tagTorus.position.set(0.86, 1.55, 0.2);
  orbitProp.add(tagTorus);

  const emeraldOrb = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.11, 1),
    new THREE.MeshStandardMaterial({
      color: 0x10b981,
      emissive: 0x10b981,
      emissiveIntensity: 0.5,
      metalness: 0.6,
      roughness: 0.2,
    })
  );
  emeraldOrb.position.set(-0.84, 1.7, -0.2);
  orbitProp.add(emeraldOrb);
  root.add(orbitProp);

  return { root, orbitProp };
}

/**
 * 3. Clarisse — Directrice Hôtel & Résidence 3D complète (blazer marine, chignon tressé, tablette & carte clé or).
 */
function buildHostClarisse(): { root: THREE.Group; orbitProp: THREE.Group } {
  const root = new THREE.Group();

  // Legs & Navy Heels
  root.add(createLegsAndShoes(0x0f172a, 0x1e3a8a));

  // Fitted Deep Navy Hospitality Blazer + Cream Blouse
  const blazerMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    roughness: 0.54,
    metalness: 0.1,
  });
  const creamMat = new THREE.MeshStandardMaterial({ color: 0xfffbf7, roughness: 0.55 });
  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xfbbf24,
    metalness: 0.92,
    roughness: 0.16,
  });

  const torsoPoints = [
    new THREE.Vector2(0.01, 0.85),
    new THREE.Vector2(0.24, 0.85),
    new THREE.Vector2(0.185, 1.15),
    new THREE.Vector2(0.25, 1.48),
    new THREE.Vector2(0.135, 1.62),
    new THREE.Vector2(0.01, 1.62),
  ];
  const torso = new THREE.Mesh(new THREE.LatheGeometry(torsoPoints, 32), blazerMat);
  torso.scale.set(1, 1, 0.72);
  root.add(torso);

  const blouse = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.32, 20), creamMat);
  blouse.rotation.x = Math.PI;
  blouse.scale.set(1, 1, 0.5);
  blouse.position.set(0, 1.44, 0.125);
  root.add(blouse);

  // Gold lapel pin
  const lapelPin = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.022, 0.012), goldMat);
  lapelPin.position.set(-0.11, 1.42, 0.18);
  root.add(lapelPin);

  const skinMat = new THREE.MeshPhysicalMaterial({ color: 0x7c4a32, roughness: 0.5 });

  // Left arm holding glowing sky-blue/emerald booking tablet
  const leftArm = new THREE.Group();
  leftArm.position.set(0.27, 1.46, 0.02);
  const leftSleeve = new THREE.Mesh(new THREE.CapsuleGeometry(0.062, 0.24, 10, 20), blazerMat);
  leftSleeve.position.set(0.04, -0.1, 0.05);
  leftSleeve.rotation.set(-0.45, 0, 0.32);
  leftArm.add(leftSleeve);
  const leftForearm = new THREE.Mesh(new THREE.CapsuleGeometry(0.046, 0.2, 10, 20), skinMat);
  leftForearm.position.set(0.05, -0.22, 0.22);
  leftForearm.rotation.set(1.05, 0, -0.12);
  leftArm.add(leftForearm);

  const bookingTablet = createDeviceMesh(0.25, 0.33, 0.022, 0x0ea5e9, 0x10b981);
  bookingTablet.position.set(0.06, -0.18, 0.35);
  bookingTablet.rotation.set(-0.4, -0.25, 0);
  leftArm.add(bookingTablet);
  root.add(leftArm);

  // Right arm holding reflective gold hotel keycard
  const rightArm = new THREE.Group();
  rightArm.position.set(-0.27, 1.46, 0.02);
  const rightSleeve = new THREE.Mesh(new THREE.CapsuleGeometry(0.062, 0.28, 10, 20), blazerMat);
  rightSleeve.position.set(-0.04, -0.14, 0.04);
  rightSleeve.rotation.set(-0.32, 0, -0.28);
  rightArm.add(rightSleeve);
  const rightForearm = new THREE.Mesh(new THREE.CapsuleGeometry(0.046, 0.2, 10, 20), skinMat);
  rightForearm.position.set(-0.06, -0.28, 0.16);
  rightForearm.rotation.set(0.9, 0, 0.1);
  rightArm.add(rightForearm);

  const keycard = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.1, 0.012), goldMat);
  keycard.position.set(-0.05, -0.26, 0.29);
  keycard.rotation.set(-0.2, 0.35, 0.15);
  rightArm.add(keycard);
  root.add(rightArm);

  // Head + Braided Updo Bun + Gold Stud Earrings
  const head = createSculptedHead(0x7c4a32);
  head.position.set(0, 1.88, 0.02);

  const hairMat = new THREE.MeshStandardMaterial({ color: 0x141210, roughness: 0.82 });
  const hairBase = new THREE.Mesh(
    new THREE.SphereGeometry(0.232, 28, 20, 0, Math.PI * 2, 0, Math.PI * 0.56),
    hairMat
  );
  hairBase.position.set(0, 0.03, -0.01);
  head.add(hairBase);

  const braidedBun = new THREE.Mesh(new THREE.SphereGeometry(0.14, 24, 24), hairMat);
  braidedBun.position.set(0, 0.3, -0.04);
  head.add(braidedBun);

  const bunRing = new THREE.Mesh(new THREE.TorusGeometry(0.125, 0.024, 12, 24), hairMat);
  bunRing.rotation.x = Math.PI * 0.5;
  bunRing.position.set(0, 0.23, -0.04);
  head.add(bunRing);

  [-0.215, 0.215].forEach((ex) => {
    const stud = new THREE.Mesh(new THREE.SphereGeometry(0.022, 12, 12), goldMat);
    stud.position.set(ex, -0.03, 0.02);
    head.add(stud);
  });
  root.add(head);

  // Orbiting 3D Props (Lagoon Key Ring + Gold Star)
  const orbitProp = new THREE.Group();
  const skyMat = new THREE.MeshStandardMaterial({
    color: 0x0ea5e9,
    emissive: 0x0ea5e9,
    emissiveIntensity: 0.65,
    metalness: 0.5,
    roughness: 0.2,
  });
  const keyRing = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.024, 16, 32), skyMat);
  keyRing.position.set(0.86, 1.55, 0.2);
  orbitProp.add(keyRing);

  const goldGem = new THREE.Mesh(new THREE.OctahedronGeometry(0.11, 0), goldMat);
  goldGem.position.set(-0.84, 1.72, -0.2);
  orbitProp.add(goldGem);
  root.add(orbitProp);

  return { root, orbitProp };
}

export default function HeroThreeScene({
  activeSector,
  scrollProgressRef,
}: HeroThreeSceneProps) {
  const reduced = useReducedMotion();
  const mountRef = useRef<HTMLDivElement>(null);
  const activeSectorRef = useRef<BusinessSector>(activeSector);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  useEffect(() => {
    activeSectorRef.current = activeSector;
  }, [activeSector]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglUnavailable(true);
      return;
    }

    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      34,
      Math.max(1, container.clientWidth) / Math.max(1, container.clientHeight),
      0.1,
      100
    );
    camera.position.set(0, 1.52, 6.2);
    camera.lookAt(0, 1.26, 0);

    // Studio 3-Point PBR Lighting Rig
    const hemiLight = new THREE.HemisphereLight(0xfff7ed, 0x18181b, 0.95);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff1e0, 2.2);
    keyLight.position.set(3.6, 5.6, 4.4);
    scene.add(keyLight);

    const fillLight = new THREE.PointLight(0xffffff, 0.9, 18);
    fillLight.position.set(-3.2, 2.2, 3.6);
    scene.add(fillLight);

    const sectorRimLight = new THREE.PointLight(SECTOR_ACCENTS[activeSectorRef.current], 4.2, 16);
    sectorRimLight.position.set(-2.8, 2.8, -1.8);
    scene.add(sectorRimLight);

    const underGlowLight = new THREE.PointLight(SECTOR_ACCENTS[activeSectorRef.current], 2.2, 8);
    underGlowLight.position.set(0, 0.35, 1.2);
    scene.add(underGlowLight);

    // Beveled Obsidian Turntable Pedestal + Luminous Rim + Outer Orbital Halo
    const pedestalGroup = new THREE.Group();
    const pedPoints = [
      new THREE.Vector2(0.01, -0.22),
      new THREE.Vector2(1.06, -0.22),
      new THREE.Vector2(1.14, -0.06),
      new THREE.Vector2(1.04, 0.0),
      new THREE.Vector2(0.01, 0.0),
    ];
    const pedMat = new THREE.MeshStandardMaterial({
      color: 0x111114,
      metalness: 0.85,
      roughness: 0.24,
    });
    const pedBase = new THREE.Mesh(new THREE.LatheGeometry(pedPoints, 48), pedMat);
    pedestalGroup.add(pedBase);

    const pedRimMat = new THREE.MeshStandardMaterial({
      color: 0xff6b00,
      emissive: 0xff6b00,
      emissiveIntensity: 1.5,
      roughness: 0.2,
    });
    const pedRim = new THREE.Mesh(new THREE.TorusGeometry(1.05, 0.018, 16, 64), pedRimMat);
    pedRim.rotation.x = Math.PI * 0.5;
    pedRim.position.y = -0.01;
    pedestalGroup.add(pedRim);
    scene.add(pedestalGroup);

    const orbitalGroup = new THREE.Group();
    const outerHaloMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0xff6b00,
      emissiveIntensity: 0.5,
      transparent: true,
      opacity: 0.32,
    });
    const outerHalo = new THREE.Mesh(new THREE.TorusGeometry(1.48, 0.009, 12, 72), outerHaloMat);
    outerHalo.rotation.x = Math.PI * 0.5;
    outerHalo.rotation.y = 0.22;
    outerHalo.position.y = 0.95;
    orbitalGroup.add(outerHalo);
    scene.add(orbitalGroup);

    // 28 Floating Glowing 3D Micro-Particles
    const particlesGroup = new THREE.Group();
    const particleGeo = new THREE.OctahedronGeometry(0.032, 0);
    const particleMat = new THREE.MeshStandardMaterial({
      color: 0xff6b00,
      emissive: 0xff6b00,
      emissiveIntensity: 1.2,
      roughness: 0.2,
    });
    const particles: { mesh: THREE.Mesh; radius: number; angle: number; baseY: number; speed: number }[] = [];
    for (let i = 0; i < 28; i++) {
      const m = new THREE.Mesh(particleGeo, particleMat);
      const radius = 1.15 + (i % 5) * 0.22;
      const angle = (i / 28) * Math.PI * 2;
      const baseY = 0.2 + ((i * 0.37) % 2.4);
      m.position.set(Math.cos(angle) * radius, baseY, Math.sin(angle) * radius);
      particlesGroup.add(m);
      particles.push({ mesh: m, radius, angle, baseY, speed: 0.15 + (i % 4) * 0.07 });
    }
    scene.add(particlesGroup);

    // Build all 3 Full-Body 3D Characters
    const chef = buildChefAminata();
    const boutique = buildMerchantKoffi();
    const hotel = buildHostClarisse();

    const characters: Record<
      BusinessSector,
      { root: THREE.Group; orbitProp: THREE.Group; scale: number; yOffset: number }
    > = {
      restaurant: { ...chef, scale: 1, yOffset: 0 },
      ecommerce: { ...boutique, scale: 0.001, yOffset: -0.6 },
      hotel: { ...hotel, scale: 0.001, yOffset: -0.6 },
    };

    (Object.keys(characters) as BusinessSector[]).forEach((key) => {
      const c = characters[key];
      c.root.scale.setScalar(c.scale);
      c.root.position.y = c.yOffset;
      c.root.visible = key === activeSectorRef.current;
      scene.add(c.root);
    });

    // ResizeObserver for crisp canvas sizing
    const updateSize = () => {
      const w = Math.max(1, container.clientWidth);
      const h = Math.max(1, container.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    updateSize();
    const ro = new ResizeObserver(updateSize);
    ro.observe(container);

    // Pointer hover parallax & click/touch drag-to-rotate
    let isDragging = false;
    let lastPointerX = 0;
    let dragYaw = 0;
    let pointerParallaxX = 0;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      lastPointerX = e.clientX;
    };
    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointerParallaxX = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 0.42;
      if (isDragging) {
        const dx = e.clientX - lastPointerX;
        lastPointerX = e.clientX;
        dragYaw += dx * 0.012;
      }
    };
    const onPointerUp = () => {
      isDragging = false;
    };

    const domEl = renderer.domElement;
    domEl.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);

    // Animation loop
    let rafId = 0;
    const clock = new THREE.Clock();
    const targetColor = new THREE.Color(SECTOR_ACCENTS[activeSectorRef.current]);
    const currentColor = new THREE.Color(SECTOR_ACCENTS[activeSectorRef.current]);
    let smoothedScroll = scrollProgressRef.current;

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.elapsedTime;
      const activeKey = activeSectorRef.current;

      // Smoothly lerp sector rim accent color
      targetColor.setHex(SECTOR_ACCENTS[activeKey]);
      currentColor.lerp(targetColor, 1 - Math.exp(-6 * dt));
      sectorRimLight.color.copy(currentColor);
      underGlowLight.color.copy(currentColor);
      pedRimMat.color.copy(currentColor);
      pedRimMat.emissive.copy(currentColor);
      outerHaloMat.emissive.copy(currentColor);
      particleMat.color.copy(currentColor);
      particleMat.emissive.copy(currentColor);

      // Smooth scroll progress
      const rawScroll = scrollProgressRef.current;
      smoothedScroll += (rawScroll - smoothedScroll) * (1 - Math.exp(-10 * dt));

      // Pedestal & outer halo rotation driven by scroll
      const idleSpin = reduced ? 0 : elapsed * 0.18;
      pedestalGroup.rotation.y = smoothedScroll * Math.PI * 2 + idleSpin + dragYaw;
      orbitalGroup.rotation.y = -smoothedScroll * Math.PI * 1.4 - idleSpin * 0.7;

      // Gentle floating particles
      if (!reduced) {
        particles.forEach((p, idx) => {
          const a = p.angle + elapsed * p.speed * 0.35 + smoothedScroll * 2.2;
          p.mesh.position.x = Math.cos(a) * p.radius;
          p.mesh.position.z = Math.sin(a) * p.radius;
          p.mesh.position.y = p.baseY + Math.sin(elapsed * 1.4 + idx) * 0.08;
          p.mesh.rotation.y = elapsed * 0.9 + idx;
        });
      }

      // Compute continuous turn angle inside each chapter
      const localPhase =
        smoothedScroll < 0.34
          ? smoothedScroll / 0.34
          : smoothedScroll < 0.68
          ? (smoothedScroll - 0.34) / 0.34
          : (smoothedScroll - 0.68) / 0.32;
      const chapterScrollYaw = (localPhase - 0.5) * 0.95;

      (Object.keys(characters) as BusinessSector[]).forEach((key) => {
        const charObj = characters[key];
        const isTarget = key === activeKey;
        const targetScale = isTarget ? 1 : 0.001;
        const targetY = isTarget ? (reduced ? 0 : Math.sin(elapsed * 1.8) * 0.03) : -0.55;

        const lerpFactor = 1 - Math.exp(-9 * dt);
        charObj.scale += (targetScale - charObj.scale) * lerpFactor;
        charObj.yOffset += (targetY - charObj.yOffset) * lerpFactor;

        charObj.root.visible = charObj.scale > 0.02;
        charObj.root.scale.setScalar(charObj.scale);
        charObj.root.position.y = charObj.yOffset;

        // Real 3D rotation: scroll turn + pointer parallax + user drag + smooth chapter exit/enter spin
        const transitionTwist = (1 - charObj.scale) * (isTarget ? -1.4 : 1.4);
        charObj.root.rotation.y =
          chapterScrollYaw + pointerParallaxX + dragYaw + transitionTwist;

        if (!reduced) {
          charObj.orbitProp.rotation.y = elapsed * 0.75;
          charObj.orbitProp.position.y = Math.sin(elapsed * 2.1) * 0.05;
        }
      });

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
      domEl.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);

      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material.dispose();
          }
        }
      });
      renderer.dispose();
      if (domEl.parentNode === container) {
        container.removeChild(domEl);
      }
    };
  }, [reduced, scrollProgressRef]);

  if (webglUnavailable) {
    return (
      <div className="w-full h-full rounded-3xl bg-white/[0.04] border border-white/10 flex flex-col items-center justify-center p-6 text-center">
        <i className="fa-solid fa-cube text-3xl text-[#FF6B00] mb-3" />
        <p className="font-display font-bold text-base text-white">Scène 3D Oresto</p>
        <p className="text-xs text-zinc-400 font-sub mt-1">
          Votre navigateur ne supporte pas WebGL pour l'affichage 3D interactif.
        </p>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full">
      <div
        ref={mountRef}
        style={{ touchAction: "pan-y" }}
        className="w-full h-full cursor-grab active:cursor-grabbing select-none"
        aria-label="Personnage 3D interactif Oresto — glissez pour faire pivoter"
      />
      <div className="pointer-events-none absolute bottom-1 right-2 sm:right-4 px-2.5 py-1 rounded-full bg-black/50 border border-white/10 backdrop-blur-sm text-[10px] font-mono-data text-zinc-400">
        Glisser ou scroller · 3D
      </div>
    </div>
  );
}
