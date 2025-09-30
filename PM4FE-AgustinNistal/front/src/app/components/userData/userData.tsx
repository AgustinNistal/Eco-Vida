'use client';
 import { useAuth } from "@/app/context/authcontext";
import React from "react";

const UserDataCard = () => {
    const { user } = useAuth();
    if (user === null) {
        return <div className="p-6 text-gray-700 shadow-md bg-red-50">Cargando datos de usuario...</div>;
    }
    if (!user) {
        return <div className="p-6 text-gray-700 shadow-md bg-red-50">No hay datos de usuario disponibles.</div>;
    }
    return (
    <div className="flex flex-col items-center justify-center gap-3 p-6 space-y-2 text-xl tracking-wider text-white rounded-lg shadow-md font-chilanka bg-gray-700/50">
        <div><strong className="text-gray-800">Nombre:</strong> {user.name}</div>
        <div><strong className="text-gray-800">Email:</strong> {user.email}</div>
        <div><strong className="text-gray-800">Dirección:</strong> {user.address}</div>
        <div><strong className="text-gray-800">Teléfono:</strong> {user.phone}</div>
      </div>
);}
export default UserDataCard;