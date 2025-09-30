import React from "react";
import UserDataCard from "../../components/userData/userData";
import OrdersCard from "@/app/components/ordersCardProfile/ordersCard";

const ProfilePage = () => {
  

  

  return (
    <div className="w-full p-6 mx-auto">

      <section className="p-6 mb-8 bg-transparent ">
      <h1 className="mb-6 text-3xl text-center text-green-800 font-boldonse">Perfil de Usuario</h1>
      <h2 className="mb-4 text-xl text-center text-green-700 font-boldonse">Datos del usuario</h2>
   <UserDataCard />
      </section>

    <section className="p-6 bg-transparent rounded-lg ">
      <h2 className="mb-4 text-xl text-center text-green-700 font-boldonse">Órdenes</h2>
    <OrdersCard/>
    </section>
    </div>
  );
};

export default ProfilePage;
