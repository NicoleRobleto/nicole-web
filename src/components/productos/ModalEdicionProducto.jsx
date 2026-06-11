import React, { useState } from "react";
import { Modal, Form, Button, Row, Col, Image } from "react-bootstrap";

const ModalEdicionProducto = ({
    mostrarModalEdicion,
    setMostrarModalEdicion,
    productoEditar,
    manejoCambioInputEdicion,
    manejoCambioArchivoActualizar,
    actualizarProducto,
    categorias,
}) => {
    const [guardando, setGuardando] = useState(false);
    const FORM_EDIT_ID = "edicion-producto-form";

    const handleCerrar = () => setMostrarModalEdicion(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (guardando) return;

        setGuardando(true);
        try {
            await actualizarProducto();
        } catch (error) {
            console.error("Error al actualizar desde el modal:", error);
        } finally {
            setGuardando(false);
        }
    };

    return (
        <Modal
            show={mostrarModalEdicion}
            onHide={handleCerrar}
            backdrop="static"
            centered
            size="lg"
        >
            <Modal.Header closeButton>
                <Modal.Title>Editar Producto</Modal.Title>
            </Modal.Header>

            <Modal.Body>
                <Form id={FORM_EDIT_ID} onSubmit={handleSubmit}>
                    <Row>
                        {/* 1. FILA PRINCIPAL: Nombre (más ancho) y Precio (más angosto) */}
                        <Col xs={12} md={8}>
                            <Form.Group className="mb-3">
                                <Form.Label>Nombre del Producto *</Form.Label>
                                <Form.Control
                                    type="text"
                                    name="nombre_producto"
                                    value={productoEditar?.nombre_producto || ""}
                                    onChange={manejoCambioInputEdicion}
                                    placeholder="Ej. Selva Negra"
                                    required
                                />
                            </Form.Group>
                        </Col>

                        <Col xs={12} md={4}>
                            <Form.Group className="mb-3">
                                <Form.Label>Precio (C$) *</Form.Label>
                                <Form.Control
                                    type="number"
                                    step="0.01"
                                    min="0"
                                    name="precio_venta"
                                    value={productoEditar?.precio_venta || ""}
                                    onChange={manejoCambioInputEdicion}
                                    placeholder="0.00"
                                    required
                                />
                            </Form.Group>
                        </Col>

                        {/* 2. FILA SECUNDARIA: Categoría */}
                        <Col xs={12}>
                            <Form.Group className="mb-3">
                                <Form.Label>Categoría *</Form.Label>
                                <Form.Select
                                    name="categoria_producto"
                                    value={productoEditar?.categoria_producto?.toString() || ""}
                                    onChange={manejoCambioInputEdicion}
                                    required
                                >
                                    <option value="">Seleccione una categoría...</option>
                                    {categorias.map((cat) => (
                                        <option key={cat.id_categoria} value={cat.id_categoria}>
                                            {cat.nombre_categoria}
                                        </option>
                                    ))}
                                </Form.Select>
                            </Form.Group>
                        </Col>

                        {/* 3. SECCIÓN MULTIMEDIA: Imagen Actual (Izquierda) y Selector de Archivo (Derecha) */}
                        <Col xs={12} md={3} className="d-flex flex-column align-items-center justify-content-center mb-3">
                            <Form.Label className="fw-bold small mb-1">Imagen actual</Form.Label>
                            {productoEditar?.imagenes_productos ? (
                                <Image
                                    src={productoEditar.imagenes_productos}
                                    width="85"
                                    height="85"
                                    rounded
                                    thumbnail
                                    style={{ objectFit: "cover" }}
                                    alt="Miniatura"
                                />
                            ) : (
                                <div
                                    className="text-muted border rounded d-flex align-items-center justify-content-center bg-light"
                                    style={{ width: "85px", height: "85px", fontSize: "0.8rem" }}
                                >
                                    Sin imagen
                                </div>
                            )}
                        </Col>

                        <Col xs={12} md={9} className="d-flex align-items-center">
                            <Form.Group className="mb-3 w-100">
                                <Form.Label>Nueva imagen opcional</Form.Label>
                                <Form.Control
                                    type="file"
                                    accept="image/*"
                                    onChange={manejoCambioArchivoActualizar}
                                />
                            </Form.Group>
                        </Col>

                        {/* 4. BLOQUE FINAL: Descripción amplia */}
                        <Col xs={12}>
                            <Form.Group className="mb-3">
                                <Form.Label>Descripción</Form.Label>
                                <Form.Control
                                    as="textarea"
                                    rows={3}
                                    name="descripcion_producto"
                                    value={productoEditar?.descripcion_producto || ""}
                                    onChange={manejoCambioInputEdicion}
                                    placeholder="Detalles, ingredientes o notas del producto..."
                                />
                            </Form.Group>
                        </Col>
                    </Row>
                </Form>
            </Modal.Body>

            <Modal.Footer>
                <Button variant="secondary" onClick={handleCerrar}>
                    Cancelar
                </Button>
                <Button
                    variant="primary"
                    type="submit"
                    form={FORM_EDIT_ID}
                    disabled={guardando}
                >
                    {guardando ? "Guardando..." : "Guardar Cambios"}
                </Button>
            </Modal.Footer>
        </Modal>
    );
};

export default ModalEdicionProducto;