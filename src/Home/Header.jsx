import Phone from './Phone'

function Header() {
  return (
    <header className="masthead">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-md-6 boxes">
            <h2>Showcase your app beautifully.</h2>
            <p>Launch your mobile app landing page faster with this free, open source theme from Start Bootstrap!</p>
            <a href="#download" className="badge-btn me-2"><i className="fa-brands fa-apple"></i> App Store</a>
            <a href="#download" className="badge-btn"><i className="fa-brands fa-google-play"></i> Google Play</a>
          </div>
          <div className="col-md-6 d-flex align-items-center justify-content-center">
            <Phone />
          </div>
        </div>
      </div>
    </header>
  )
}
export default Header
