import React from 'react'
import Card from '../../Card/Card'
import styles from "./Home.module.css"

interface HomeProps {
    role: string
}
const Home: React.FC<HomeProps> = ({ role }) => {
    return (
        <div className={styles.home}>
            <h2>Bienvenido</h2>
            <div className={styles.sectionCard}>
                {role === "SuperAdmin" && (
                    <>
                        <Card title={"Admins"} description='Gestiona administradores de empresas (crear, editar, eliminar).' path='/admins'></Card>
                        <Card title={"SuperAdmins"} description='Gestiona superadmins con permisos globales (crear, editar, eliminar).' path='/superadmins'></Card>
                        <Card title={"Empresas"} description='Crea, edita o elimina empresas y asigna uno o varios  admin a cada una.' path='/enterprises'></Card>
                        {/* <Card title={"Perfil"} description='Edita tu información personal y cambia tu contraseña.' path='/'></Card> */}
                    </>
                )}
                {role === "Admin" && (
                    <>
                        <Card title={"Usuarios"} description='Gestiona los usuarios de WhatsApp que interactúan con el chatbot.' path='/wsp-users'></Card>
                        <Card title={"Archivos"} description='Sube, edita o elimina los archivos con los que el chatbot se entrena para responder a los usuarios.' path='/files'></Card>
                        {/* <Card title={"Perfil"} description='Edita tu información personal y cambia tu contraseña.' path='/'></Card> */}
                    </>
                )}

            </div>
        </div>
    )
}

export default Home