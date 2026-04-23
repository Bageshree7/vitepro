import React from 'react'

function Register() {
  return (
        <div>
      <div className="container my-3">
        <div className="row align-items-center">
          <div className="col-md-6">
            <img
              src="/imgs/register.jpg"
              className="img-fluid img-thumbnail shadow"
            ></img>
          </div>
          <div className="col-md-6">
            <h2 className="text-muted">Register Here</h2>
            <form>
              <div className="mb-3">
                <label htmlFor="name" className="form-label">
                  Enter Name
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="name"
                  aria-describedby="emailHelp"
                  placeholder="Enter name here"
                  autoComplete="off"
                />
              </div>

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
                <label htmlFor="email" className="form-label">
                  Enter Your Password
                </label>
                <input
                  type="password"
                  className="form-control"
                  id="email"
                  aria-describedby="emailHelp"
                  placeholder="Password should be of 8 characters and shall include atleast one unique character"
                  autoComplete="off"
                />
              </div>

              <div className="mb-3">
                <label htmlFor="mob" className="form-label">
                  Enter Mobile Number
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="mob"
                  aria-describedby="emailHelp"
                  placeholder="Enter valid mobile number"
                  autoComplete="off"
                />
              </div>

              <div className="mb-3">
                <label htmlFor="age" className="form-label">
                  Enter Age
                </label>
                <input
                  type="number"
                  className="form-control"
                  id="mob"
                  aria-describedby="emailHelp"
                  placeholder="Enter your completed age"
                  autoComplete="off"
                />
              </div>


              <button type="submit" className="btn btn-primary">
                Register
              </button>

              <button className="btn btn-secondary ms-2">Clear</button>
            </form>
            <p> 
              Already have an account?
            <a href="http://localhost:5173/login"> Login 
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Register

