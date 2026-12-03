import DashboardLayout from "@/components/DashboardLayout";

// El menu del administrador: el mismo marco que "Mi cuenta", con otras secciones
const SECCIONES = [
    {
        titulo: "General",
        enlaces: [{ ruta: "/admin", texto: "Resumen", fin: true }],
    },
    {
        titulo: "Tienda",
        enlaces: [{ ruta: "/admin/ordenes", texto: "Órdenes" }],
    },
];

function Admin() {
    return <DashboardLayout tiutlo="administración" secciones={SECCIONES} />
}

export default Admin;

