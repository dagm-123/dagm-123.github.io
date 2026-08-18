import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { ArrowRight, Globe as GlobeIcon } from 'lucide-react';

/**
 * GlobalConnections Component — Interactive Three.js 3D Sphere & Connection Arcs
 * Highlights local expertise in San Cristóbal, Venezuela and international advisory connections.
 */
export default function GlobalConnections({ onOpenCalendly }) {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth;
    const height = container.clientHeight || 500;

    // 1. Scene, Camera, Renderer Setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 220;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // 2. Globe Sphere Group
    const globeGroup = new THREE.Group();
    scene.add(globeGroup);

    const R = 75; // Globe radius

    // Main Sphere Wireframe Geometry (Fine Obsidian & Graphite)
    const sphereGeo = new THREE.SphereGeometry(R, 36, 36);
    const sphereMat = new THREE.MeshBasicMaterial({
      color: 0x242421,
      wireframe: true,
      transparent: true,
      opacity: 0.25,
    });
    const sphereMesh = new THREE.Mesh(sphereGeo, sphereMat);
    globeGroup.add(sphereMesh);

    // Inner Dark Core Sphere
    const innerGeo = new THREE.SphereGeometry(R - 0.5, 32, 32);
    const innerMat = new THREE.MeshBasicMaterial({ color: 0x0B0B0A });
    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
    globeGroup.add(innerMesh);

    // Lat/Lon conversion utility function
    const latLonToVector3 = (lat, lon, radius) => {
      const phi = (90 - lat) * (Math.PI / 180);
      const theta = (lon + 180) * (Math.PI / 180);
      const x = -(radius * Math.sin(phi) * Math.cos(theta));
      const z = radius * Math.sin(phi) * Math.sin(theta);
      const y = radius * Math.cos(phi);
      return new THREE.Vector3(x, y, z);
    };

    // Locations coordinates
    const sanCristobal = { name: 'San Cristóbal', lat: 7.76, lon: -72.22 };
    const globalHubs = [
      { name: 'Miami', lat: 25.76, lon: -80.19 },
      { name: 'Madrid', lat: 40.41, lon: -3.7 },
      { name: 'Bogotá', lat: 4.71, lon: -74.07 },
      { name: 'Panamá', lat: 8.98, lon: -79.51 },
      { name: 'New York', lat: 40.71, lon: -74.0 },
    ];

    // San Cristóbal Beacon Marker
    const scPos = latLonToVector3(sanCristobal.lat, sanCristobal.lon, R);
    
    // Beacon Dot
    const markerGeo = new THREE.SphereGeometry(2.5, 16, 16);
    const markerMat = new THREE.MeshBasicMaterial({ color: 0xB6A27A });
    const scMarker = new THREE.Mesh(markerGeo, markerMat);
    scMarker.position.copy(scPos);
    globeGroup.add(scMarker);

    // Pulsing Outer Ring around San Cristóbal
    const ringGeo = new THREE.RingGeometry(3.5, 5, 32);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xB6A27A,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.8,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.position.copy(scPos);
    ringMesh.lookAt(new THREE.Vector3(0, 0, 0));
    globeGroup.add(ringMesh);

    // Create Connection Arcs to Global Hubs
    globalHubs.forEach((hub) => {
      const hubPos = latLonToVector3(hub.lat, hub.lon, R);

      // Hub Marker Dot
      const hubDotGeo = new THREE.SphereGeometry(1.4, 12, 12);
      const hubDotMat = new THREE.MeshBasicMaterial({ color: 0xF3F1EB });
      const hubDot = new THREE.Mesh(hubDotGeo, hubDotMat);
      hubDot.position.copy(hubPos);
      globeGroup.add(hubDot);

      // 3D Quadratic Curved Arc
      const midPoint = new THREE.Vector3()
        .addVectors(scPos, hubPos)
        .multiplyScalar(0.5);
      const distance = scPos.distanceTo(hubPos);
      midPoint.normalize().multiplyScalar(R + distance * 0.35); // Lift arc outwards

      const curve = new THREE.QuadraticBezierCurve3(scPos, midPoint, hubPos);
      const points = curve.getPoints(50);
      const arcGeo = new THREE.BufferGeometry().setFromPoints(points);
      const arcMat = new THREE.LineBasicMaterial({
        color: 0xB6A27A,
        transparent: true,
        opacity: 0.6,
      });
      const arcLine = new THREE.Line(arcGeo, arcMat);
      globeGroup.add(arcLine);
    });

    // Initial Rotation Positioning to highlight South/North America & Atlantic
    globeGroup.rotation.y = Math.PI * 1.35;
    globeGroup.rotation.x = Math.PI * 0.1;

    // Interactive Drag Mechanics
    let isDragging = false;
    let previousMousePosition = { x: 0, y: 0 };

    const handleMouseDown = (e) => {
      isDragging = true;
      previousMousePosition = { x: e.clientX, y: e.clientY };
    };

    const handleMouseMove = (e) => {
      if (!isDragging) return;
      const deltaX = e.clientX - previousMousePosition.x;
      const deltaY = e.clientY - previousMousePosition.y;

      globeGroup.rotation.y += deltaX * 0.008;
      globeGroup.rotation.x += deltaY * 0.008;

      previousMousePosition = { x: e.clientX, y: e.clientY };
    };

    const handleMouseUp = () => {
      isDragging = false;
    };

    const domElement = renderer.domElement;
    domElement.style.cursor = 'grab';
    domElement.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);

    // Animation Loop
    let animId;
    let ringScale = 1;
    let ringGrowing = true;

    const animate = () => {
      animId = requestAnimationFrame(animate);

      // Slow autonomous rotation when not dragging
      if (!isDragging) {
        globeGroup.rotation.y += 0.002;
      }

      // Ring pulsing effect
      if (ringGrowing) {
        ringScale += 0.008;
        if (ringScale > 1.8) ringGrowing = false;
      } else {
        ringScale -= 0.008;
        if (ringScale < 1.0) ringGrowing = true;
      }
      ringMesh.scale.set(ringScale, ringScale, 1);
      ringMat.opacity = 0.9 - (ringScale - 1) * 0.8;

      renderer.render(scene, camera);
    };

    animate();

    // Window Resize Handling
    const handleResize = () => {
      if (!container) return;
      const newW = container.clientWidth;
      const newH = container.clientHeight || 500;
      camera.aspect = newW / newH;
      camera.updateProjectionMatrix();
      renderer.setSize(newW, newH);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      domElement.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <section
      id="global"
      style={{
        width: '100%',
        backgroundColor: 'var(--obsidian)',
        padding: 'var(--section-padding-y) var(--site-padding-x)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          maxWidth: '1440px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
          gap: '4rem',
          alignItems: 'center',
        }}
      >
        {/* Left Column: Text & Strategic Clarification */}
        <div>
          <div className="section-label">GLOBAL CONNECTIONS</div>

          <h2 className="heading-secondary" style={{ color: 'var(--ivory)', marginBottom: '1.75rem' }}>
            UNA PERSPECTIVA LOCAL.<br />
            CONEXIONES GLOBALES.
          </h2>

          <p
            style={{
              fontFamily: 'var(--font-ui)',
              fontSize: '1.1rem',
              fontWeight: 300,
              color: 'var(--stone)',
              lineHeight: 1.8,
              marginBottom: '2.5rem',
            }}
          >
            Desde Venezuela conecto compradores, propietarios e inversionistas con profesionales inmobiliarios de confianza en distintos mercados del mundo.
          </p>

          {/* Compliance & Referral Integrity Callout */}
          <div
            style={{
              backgroundColor: 'var(--graphite)',
              borderLeft: '2px solid var(--champagne)',
              padding: '1.25rem 1.5rem',
              marginBottom: '3rem',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.5rem' }}>
              <GlobeIcon size={16} color="#B6A27A" />
              <span
                style={{
                  fontFamily: 'var(--font-ui)',
                  fontSize: '0.72rem',
                  fontWeight: 700,
                  letterSpacing: '0.18em',
                  color: 'var(--champagne)',
                  textTransform: 'uppercase',
                }}
              >
                RED DE REFERENCIAS INTERNACIONALES
              </span>
            </div>
            <p
              style={{
                fontFamily: 'var(--font-ui)',
                fontSize: '0.88rem',
                color: 'var(--stone)',
                lineHeight: 1.6,
              }}
            >
              Cuando una operación requiere presencia fuera de Venezuela, GALIÑO & CO. facilita la conexión directa con asesores inmobiliarios aliados del mercado correspondiente, garantizando el mismo estándar de rigor y profesionalismo.
            </p>
          </div>

          <button onClick={onOpenCalendly} className="btn-primary" data-cursor="OPEN">
            HABLEMOS DE TU PROYECTO <ArrowRight size={18} />
          </button>
        </div>

        {/* Right Column: 3D Interactive WebGL Globe Canvas */}
        <div
          style={{
            position: 'relative',
            width: '100%',
            height: '520px',
            backgroundColor: 'rgba(36, 36, 33, 0.4)',
            border: '1px solid rgba(182, 162, 122, 0.2)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {/* Globe Canvas Container */}
          <div
            ref={mountRef}
            style={{
              width: '100%',
              height: '100%',
            }}
          />

          {/* Interactive Cue Badge overlay */}
          <div
            style={{
              position: 'absolute',
              bottom: '1.25rem',
              right: '1.5rem',
              backgroundColor: 'rgba(11, 11, 10, 0.85)',
              backdropFilter: 'blur(8px)',
              padding: '0.4rem 0.9rem',
              border: '1px solid rgba(243, 241, 235, 0.1)',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              pointerEvents: 'none',
            }}
          >
            <span
              style={{
                width: '6px',
                height: '6px',
                borderRadius: '50%',
                backgroundColor: 'var(--champagne)',
              }}
            />
            <span
              style={{
                fontFamily: 'var(--font-ui)',
                fontSize: '0.65rem',
                fontWeight: 600,
                letterSpacing: '0.15em',
                color: 'var(--stone)',
                textTransform: 'uppercase',
              }}
            >
              SAN CRISTÓBAL · GLOBAL HUB ARCS
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
