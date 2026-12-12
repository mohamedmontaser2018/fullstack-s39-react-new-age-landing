function Navbar() {
  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm p-2 sticky-top">
        <div className="container">
          <a className="navbar-brand fw-bold" href="#">Start Bootstrap</a>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav ms-auto align-items-center">
              <li className="nav-item"><a className="nav-link" href="#features">Features</a></li>
              <li className="nav-item"><a className="nav-link" href="#download">Download</a></li>
              <li className="nav-item ms-lg-3">
                {/* Button trigger modal – a comment inside JSX uses { } */}
                <button type="button" className="btn btn-primary rounded-pill px-3" data-bs-toggle="modal" data-bs-target="#exampleModal">
                  <i className="fa-solid fa-comment me-2"></i>Send Feedback
                </button>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <div className="modal fade" id="exampleModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title" id="exampleModalLabel">Send Feedback</h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div className="modal-body">
              <input className="form-control mb-2" placeholder="Your name" />
              <textarea className="form-control" rows="3" placeholder="Your message"></textarea>
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
              <button type="button" className="btn btn-primary" data-bs-dismiss="modal">Send</button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
export default Navbar
