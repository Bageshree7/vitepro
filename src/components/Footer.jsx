import React, { useState, useEffect } from "react";

function Footer() {
    const [dateTime, setDateTime] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => setDateTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);
    return (
        <div>
            <div className="container my-5">

                <footer className="text-center text-lg-start text-white" style={{ backgroundColor: '#3e4551' }}>

                    <div className="container p-4 pb-0">

                        <section className>

                            <div className="row">

                                <div className="col-lg-4 col-md-6 mb-4 mb-md-0">
                                    <h5 className="text-uppercase">MORE</h5>
                                    <p>
                                        Visit our other sites
                                    </p>
                                </div>

                                <div className="col-lg-2 col-md-6 mb-4 mb-md-0">
                                    <h5 className="text-uppercase">Links</h5>
                                    <ul className="list-unstyled mb-0">
                                        <li>
                                            <a href="https://www.google.com/aclk?sa=L&ai=DChsSEwi7o-bDpd-PAxUiH4MDHbQnGQ0YACICCAEQABoCc2Y&co=1&ase=2&gclid=Cj0KCQjwuKnGBhD5ARIsAD19Rsa9aueH97ykF661EJ1ghdFGAtueiXx5lhWA2ZB08kComXa05Bd4flIaAp93EALw_wcB&cce=2&category=acrcp_v1_32&sig=AOD64_1eIEH4WrO_fQFZ0asyN5kfsBZ2rA&q&nis=4&adurl&ved=2ahUKEwiFxtrDpd-PAxXD1jgGHT-WNi4Q0Qx6BAgYEAE" className="text-white">Thrillophilia</a>
                                        </li>
                                        <li>
                                            <a href="https://www.google.com/aclk?sa=L&ai=DChsSEwi7o-bDpd-PAxUiH4MDHbQnGQ0YACICCAEQARoCc2Y&co=1&ase=2&gclid=Cj0KCQjwuKnGBhD5ARIsAD19RsZs5ISvRD-WfQFY9_YpCOc4Rv5nd79MzITT-tlGs8A2DgNq7CbUqFcaApSzEALw_wcB&cce=2&category=acrcp_v1_32&sig=AOD64_3Mk6IA29nm5kmEj1Nh_gqMag9tCA&q&nis=4&adurl&ved=2ahUKEwiFxtrDpd-PAxXD1jgGHT-WNi4Q0Qx6BAgWEAE" className="text-white">Thomas cook India</a>
                                        </li>
                                        <li>
                                            <a href="https://www.google.com/aclk?sa=L&ai=DChsSEwi7o-bDpd-PAxUiH4MDHbQnGQ0YACICCAEQAhoCc2Y&co=1&ase=2&gclid=Cj0KCQjwuKnGBhD5ARIsAD19RsZK-wk6g8LznN-pOMzHFoZR2rh6qH2d20GA1i6ahJ9qmfKH5FENpJQaAshgEALw_wcB&cce=2&category=acrcp_v1_32&sig=AOD64_3-t-XStkfo6bchbBeSUHnRS6Whdg&q&nis=4&adurl&ved=2ahUKEwiFxtrDpd-PAxXD1jgGHT-WNi4Q0Qx6BAgZEAE" className="text-white">Holidify</a>
                                        </li>
                                        <li>
                                            <a href="https://www.veenaworld.com/world/italy-tour-packages/c" className="text-white">VeenaWorld</a>
                                        </li>
                                    </ul>
                                </div>

                            </div>

                        </section>
                    </div>

                    <div className="text-center py-3 footer-bottom">
            © {new Date().getFullYear()}{" "}
            <span className="fw-bold">GoItaly</span> | All Rights Reserved
          </div>
                    {/* Copyright */}
                </footer>

            </div>


        </div>
    )
}

export default Footer
