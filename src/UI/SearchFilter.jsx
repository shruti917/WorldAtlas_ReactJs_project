import React from 'react'

const SearchFilter = ({search,setSearch, filter, setFilter}) => {

    const handleChange=(e)=>{
        e.preventDefault();
setSearch(e.target.value) ;
    };

    const handleSelectChange= (e)=>{
 e.preventDefault();
        setFilter(e.target.value);
    };


  return (
    <div>
      <input
      type='text'
      value={search}
      placeholder='Search'
      onChange={handleChange}
      autoComplete='off'
      />
      <div>
        <select className='select-section' value={filter} onChange={handleSelectChange}>
            <option value='All'> All</option>
            <option value='Africa'>Africa</option>
            <option value='Asia'>Asia</option>
            <option value='America'>America</option>
            <option value='Europe'>Europe</option>
            <option value='Oceania'> Oceania</option>
        </select>
      </div>
    </div>
  )
}

export default SearchFilter
