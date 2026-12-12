function Footer() {
  // inline styles in JSX are objects with camelCase keys
  const textStyle = { color: '#fff', textAlign: 'center', fontSize: '0.9rem' }
  return (
    <footer className="text-center p-4 bg-dark">
      <div className="container">
        <div className="row">
          <div className="col-md-12">
            <h5 style={textStyle}>© Your Website 2026. All Rights Reserved.</h5>
            <a href="#" style={{ color: '#adb5bd' }}>Privacy</a> · <a href="#" style={{ color: '#adb5bd' }}>Terms</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
export default Footer
