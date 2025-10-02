import "./App.css";
import { useState } from "react";


const productosCafe = [
  { id: 1, nombre: "Café Americano", precio: 25, categoria: "bebidas" },
  { id: 2, nombre: "Café Latte", precio: 35, categoria: "bebidas" },
  { id: 3, nombre: "Capuchino", precio: 40, categoria: "bebidas" },
  { id: 4, nombre: "Expreso", precio: 20, categoria: "bebidas" },
  { id: 5, nombre: "Mocha", precio: 45, categoria: "bebidas" },
  { id: 6, nombre: "Té Chai", precio: 30, categoria: "bebidas" },
  { id: 7, nombre: "Pastel de Chocolate", precio: 50, categoria: "postres" },
  { id: 8, nombre: "Galletas", precio: 15, categoria: "postres" },
  { id: 9, nombre: "Panini", precio: 60, categoria: "comida" },
];

function App() {
  return (
    <>
      <div className="App container-fluid p-0 m-0">
        <Navbar />
        <FormVentasCafe />
        <Footer />
      </div>
    </>
  );
}

function Navbar() {
  return (
    <>
      <div className="bg-wrapper">
        <nav className="navbar bkg-light navbar-expand-lg justify-content-between p-4 fs-4 ">
          <a className="navbar-brand text-light fs-4" href="#">
          Café 
          </a>
          <div className="" id="navbarNavAltMarkup">
            <div className="navbar-nav">
              <a
                className="nav-item nav-link disabled text-light pe-4"
                href="#"
              >
                Inicio
              </a>
              <a className="nav-item nav-link active text-light pe-4" href="#">
                Ventas
              </a>
              <a
                className="nav-item nav-link disabled text-light pe-4"
                href="#"
              >
                Reportes
              </a>
            </div>
          </div>
        </nav>

        <div className="mt-5 text-center">
          <h1 className="display-1 fw-bold text-light">El Dicho</h1>
          <h3 className="text-light">El mejor lugar para escuchar chismes</h3>
        </div>
      </div>
    </>
  );
}

function FormVentasCafe() {
  const [carrito, setCarrito] = useState([]);
  const [cliente, setCliente] = useState("");
  const [mostrarTicket, setMostrarTicket] = useState(false);

  const agregarAlCarrito = (producto) => {
    const productoExistente = carrito.find(item => item.id === producto.id);
    
    if (productoExistente) {
      setCarrito(carrito.map(item =>
        item.id === producto.id
          ? { ...item, cantidad: item.cantidad + 1 }
          : item
      ));
    } else {
      setCarrito([...carrito, { ...producto, cantidad: 1 }]);
    }
  };

  const eliminarDelCarrito = (id) => {
    setCarrito(carrito.filter(item => item.id !== id));
  };

  const modificarCantidad = (id, nuevaCantidad) => {
    if (nuevaCantidad <= 0) {
      eliminarDelCarrito(id);
    } else {
      setCarrito(carrito.map(item =>
        item.id === id ? { ...item, cantidad: nuevaCantidad } : item
      ));
    }
  };

  const calcularTotal = () => {
    return carrito.reduce((total, item) => total + (item.precio * item.cantidad), 0);
  };

  const finalizarVenta = () => {
    if (carrito.length === 0) {
      window.Swal.fire({
  icon: "error",
  title: "Oops...",
  text: "No hay productos en el carrito"
});
      return ;
    }
    setMostrarTicket(true);
  };

  const nuevaVenta = () => {
    setCarrito([]);
    setCliente("");
    setMostrarTicket(false);
  };

  return (
    <>
      <div className="formulario container-fluid d-flex justify-content-center align-items-center p-5">
        <div className="bg-light p-5 rounded-3 w-100">
          {mostrarTicket ? (
            <Ticket 
              carrito={carrito} 
              total={calcularTotal()} 
              cliente={cliente}
              onNuevaVenta={nuevaVenta}
            />
          ) : (
            <div className="row">
              <div className="col-md-8">
                <h3 className="mb-4">Menú de Productos</h3>
                <div className="row">
                  {productosCafe.map((producto) => (
                    <div key={producto.id} className="col-sm-4 mb-3">
                      <div className="card h-100">
                        <div className="card-body">
                          <h5 className="card-title">{producto.nombre}</h5>
                          <p className="card-text">
                            ${producto.precio} MXN
                          </p>
                          <button 
                            className="btn btn-success"
                            onClick={() => agregarAlCarrito(producto)}
                          >
                            Agregar al Carrito
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            
              <div className="col-md-4 mt-5">
                <div className="card">
                  <div className="card-header">
                    <h5 className="card-title mb-0">Carrito de Compras</h5>
                  </div>
                  <div className="card-body">
                    <div className="mb-3">
                      <label className="form-label">Nombre del Cliente</label>
                      <input
                        type="text"
                        className="form-control"
                        value={cliente}
                        onChange={(e) => setCliente(e.target.value)}
                        placeholder="Cliente"
                      />
                    </div>

                    {carrito.length === 0 ? (
                      <p className="text-muted">El carrito está vacío</p>
                    ) : (
                      <>
                        {carrito.map((item) => (
                          <div key={item.id} className="d-flex justify-content-between align-items-center mb-2 border-bottom pb-2">
                            <div>
                              <strong>{item.nombre}</strong>
                              <br />
                              <small>${item.precio} c/u</small>
                            </div>
                            <div className="d-flex align-items-center">
                              <button 
                                className="btn btn-sm btn-outline-secondary"
                                onClick={() => modificarCantidad(item.id, item.cantidad - 1)}
                              >
                                -
                              </button>
                              <span className="mx-2">{item.cantidad}</span>
                              <button 
                                className="btn btn-sm btn-outline-secondary"
                                onClick={() => modificarCantidad(item.id, item.cantidad + 1)}
                              >
                                +
                              </button>
                              <button 
                                className="btn btn-sm btn-danger ms-2"
                                onClick={() => eliminarDelCarrito(item.id)}
                              >
                                🗑️
                              </button>
                            </div>
                          </div>
                        ))}
                        
                        <div className="mt-3">
                          <h5>Total: ${calcularTotal()} MXN</h5>
                          <button 
                            className="btn btn-primary w-100 mt-2"
                            onClick={finalizarVenta}
                          >
                            Finalizar Venta
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

function Ticket({ carrito, total, cliente, onNuevaVenta }) {
  const fecha = new Date().toLocaleString();

  return (
    <div className="ticket">
      <div className="text-center mb-4">
        <h3>El Dicho</h3>
        <p>Ticket de Venta</p>
        <p className="text-muted small">{fecha}</p>
      </div>
      
      {cliente && <p><strong>Cliente:</strong> {cliente}</p>}
      
      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Producto</th>
            <th>Cant.</th>
            <th>Precio</th>
            <th>Subtotal</th>
          </tr>
        </thead>
        <tbody>
          {carrito.map((item) => (
            <tr key={item.id}>
              <td>{item.nombre}</td>
              <td>{item.cantidad}</td>
              <td>${item.precio}</td>
              <td>${item.precio * item.cantidad}</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <td colSpan="3" className="text-end"><strong>Total:</strong></td>
            <td><strong>${total}</strong></td>
          </tr>
        </tfoot>
      </table>
      
      <div className="text-center mt-4">
        <p className="text-muted">¡Gracias por su compra!</p>
        <button className="btn btn-success" onClick={onNuevaVenta}>
          Nueva Venta
        </button>
      </div>
    </div>
  );
}

function Footer() {
  return (
    <>
      <footer className="bg-dark text-center text-white m-0 p-0">
        <div className="container-fluid p-4">
          <section>
            <h5>Café El Dicho</h5>
            <p>El mejor café de la ciudad</p>
            <p>Horario: Lunes a Domingo 7:00 AM - 10:00 PM</p>
          </section>
        </div>

        <div
          className="text-center p-3"
          style={{ backgroundColor: "rgba(0, 0, 0, 0.2)" }}
        >
          © 2024 Café El Dicho- Sistema de Punto de Venta
        </div>
      </footer>
    </>
  );
}


import PropTypes from "prop-types";


Ticket.propTypes = {
  carrito: PropTypes.array.isRequired,
  total: PropTypes.number.isRequired,
  cliente: PropTypes.string,
  onNuevaVenta: PropTypes.func.isRequired,
};

export default App;