import Phone from './Phone'

const features = [
  { icon: 'fa-phone', title: 'Device Mockups', text: 'Ready to use HTML/CSS device mockups, no Photoshop required!' },
  { icon: 'fa-heart', title: 'Flexible Use', text: 'Put an image, video, animation, or anything else in the screen!' },
  { icon: 'fa-unlock', title: 'Free to Use', text: 'As always, this theme is free to download and use for any purpose!' },
  { icon: 'fa-code', title: 'Open Source', text: 'Since this theme is MIT licensed, you can use it commercially!' },
]

function Device() {
  return (
    <section id="features" className="device container py-5">
      <div className="row align-content-center d-flex">
        <div className="col-md-5 d-flex justify-content-center mb-4"><Phone /></div>
        <div className="col-md-7 align-content-center d-flex">
          <div className="row text-center">
            {features.map((f) => (
              <div className="col-md-6 mb-4" key={f.title}>
                <i className={`fa-solid ${f.icon} hart-icon`}></i>
                <h2>{f.title}</h2>
                <h5>{f.text}</h5>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
export default Device
