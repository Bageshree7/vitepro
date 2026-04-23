import React from 'react'
import { Link } from 'react-router-dom';

function PageNotFound() {
  return (
    <div>
        <div ClassName="pnf">
            <div ClassNAme="pnf-title">
                <h1> $404 </h1>
                <h2>Opps.....! Page Not Found </h2>
            </div>
            <Link to="/">Back to home </Link>
        </div>
      
    </div>
  )
}

export default PageNotFound
