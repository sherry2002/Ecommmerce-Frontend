import React from 'react';
import { useSelector } from 'react-redux';

const CategoryItem = ({category, key}) => {
  const theme = useSelector((state) => state.theme.value)

  return (
    <a key={key} href={`#${category.name}`} className={`${theme} text-capitalize mr-2 btn-light py-2 px-3 flex-shrink-0 position-relative overflow-hidden rounded-3`}>
      {category.name}
    </a>
  )
}

export default CategoryItem
