import React from 'react'

const Navbar = () => {
  return (
    <nav className='navbar navbar-dark bg-dark fixed-top'>
        <div className='container-fluid'>
            <span className='navbar-brand mb-0 h1'>
                <i className='bi bi-box-seam me-2'></i>
                Gestão de Estoque
            </span>
        </div>
    </nav>
  )
}

export default Navbar