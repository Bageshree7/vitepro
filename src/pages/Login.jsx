import React from 'react'

function Login() {
  return (
    <div>
      <div className="container my-3">
        <div className="row align-items-center">
          <div className="col-md-6">
            <img
              src="/imgs/login.jpg"
              className="img-fluid img-thumbnail shadow"
            ></img>
          </div>
          <div className="col-md-6">
            <h2 className="text-muted">Login to GoItaly</h2>
            <form>
              <div className="mb-3">
                <label htmlFor="email" className="form-label">
                  Enter Email Address
                </label>
                <input
                  type="email"
                  className="form-control"
                  id="email"
                  aria-describedby="emailHelp"
                  placeholder="Enter email here"
                  autoComplete="off"
                />
              </div>

              <div className="mb-3">
                <label htmlFor="password" className="form-label">
                  Enter Password
                </label>
                <input
                  type="password"
                  className="form-control"
                  id="password"
                  aria-describedby="passwordHelp"
                  placeholder="Enter password here"
                  autoComplete="off"
                />
              </div>


              <button type="submit" className="btn btn-primary">
                Login
              </button>

              <button className="btn btn-secondary ms-2">Clear</button>
            </form>
            <p> Dont have an Accuont??
               Then
            <a href="http://localhost:5173/register"> Register Here
            </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login;

