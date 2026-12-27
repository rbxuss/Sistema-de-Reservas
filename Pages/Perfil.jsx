import LoginHeader from "../components/LoginHeader.jsx";
import "../styles/modules/sesiones/usuario/perfil.css";
import Login from "./Login.jsx";
import { useState } from "react";




function Perfil() {

    const [usuario, setUsuario] = useState(() => {
        const guardado = localStorage.getItem("usuario");
        return guardado ? JSON.parse(guardado) : null;
    });

    return (
        <div className="inicio-sesion-pagina">
            <a className="l-enlace-saltar" href="#main-content">Saltar al contenido principal</a>
            <LoginHeader />

            {usuario ? (
                <main id="main-content" className="perfil-principal">
                    <div className="perfil-layout">
                        <aside className="perfil-barra-lateral">
                            <div className="perfil-identidad">
                                <div className="perfil-avatar" aria-hidden="true">U</div>
                                <p className="perfil-identidad-titulo">Mi cuenta</p>
                                <p className="perfil-identidad-descripcion">GranDestino</p>
                            </div>

                            <nav className="perfil-navegacion" aria-label="Secciones del perfil">
                                <button className="perfil-navegacion-boton is-activo" type="button" aria-current="page">
                                    Datos personales
                                </button>
                                <button className="perfil-navegacion-boton" type="button">
                                    Mis reservas
                                </button>
                                <button className="perfil-navegacion-boton" type="button">
                                    Seguridad
                                </button>
                            </nav>
                        </aside>

                        <section className="perfil-contenido" aria-labelledby="perfil-titulo">
                            <p className="perfil-etiqueta">INFORMACIÓN DE CUENTA</p>
                            <h1 id="perfil-titulo" className="perfil-titulo">Datos personales</h1>
                            <p className="perfil-descripcion">
                                Aquí puedes consultar la información de tu perfil.
                            </p>

                            <div className="perfil-datos">
                                <div className="perfil-dato">
                                    <span className="perfil-dato-etiqueta">Nombre</span>
                                    <p className="perfil-dato-valor">{usuario.nombre}</p>
                                </div>
                                <div className="perfil-dato">
                                    <span className="perfil-dato-etiqueta">Apellido</span>
                                    <p className="perfil-dato-valor">{usuario.apellido}</p>
                                </div>
                                <div className="perfil-dato">
                                    <span className="perfil-dato-etiqueta">Correo electrónico</span>
                                    <p className="perfil-dato-valor">{usuario.email}</p>
                                </div>
                                <div className="perfil-dato">
                                    <span className="perfil-dato-etiqueta">Teléfono</span>
                                    <p className="perfil-dato-valor">{usuario.telefono || "No especificado"}</p>
                                </div>
                            </div>
                        </section>
                    </div>
                </main>
            ) : (
                <Login />

            )}
            <footer className="inicio-sesion-pie">
                <p className="inicio-sesion-pie-texto">&copy; 2025 GranDestino.</p>
            </footer>
        </div>
    );
}

export default Perfil;