import React from 'react'

function Pagination(props) {
    const {totalPages,currentPage,handlePageChange,handlePrevPage,handleNextPage} = props
  return (
    <div className='pagination-container'>
            <button className='arrow' onClick={handlePrevPage} disabled={currentPage === 0}>⬅️</button>
            {[...Array(totalPages).keys()].map((page) => {
              return (
                <button
                  className={`pagination-button ${currentPage === page ? 'active' : ''}`}
                  key={page}
                  disabled={currentPage === totalPages}
                  onClick={() => handlePageChange(page)}
                >
                  {page+1}
                </button>
              )
            })}
            <button className='arrow' onClick={handleNextPage} disabled={currentPage === totalPages - 1}>➡️</button>
          </div> )
}

export default Pagination