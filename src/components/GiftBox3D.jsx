import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Box, Float } from '@react-three/drei';

const GiftBox3D = () => {
    const meshRef = useRef();

    useFrame((state) => {
        if (meshRef.current) {
            meshRef.current.rotation.y += 0.01;
        }
    });

    return (
        <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
            <mesh ref={meshRef}>
                {/* Main Box */}
                <Box args={[2, 2, 2]} position={[0, 0, 0]}>
                    <meshStandardMaterial color="#E5B7A1" />
                </Box>

                {/* Ribbon - Vertical */}
                <Box args={[0.5, 2.1, 2.1]} position={[0, 0, 0]}>
                    <meshStandardMaterial color="#B026FF" />
                </Box>

                {/* Ribbon - Horizontal */}
                <Box args={[2.1, 0.5, 2.1]} position={[0, 0, 0]}>
                    <meshStandardMaterial color="#B026FF" />
                </Box>

                {/* Ribbon - Depth */}
                <Box args={[2.1, 2.1, 0.5]} position={[0, 0, 0]}>
                    <meshStandardMaterial color="#B026FF" />
                </Box>
            </mesh>
        </Float>
    );
};

export default GiftBox3D;
