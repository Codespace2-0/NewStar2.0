

const Title = ({ text1,text2 }) => {
  return (
    <div className='inline-flex gap-2 items-center mb-3'>
      <p className='poppins-bold text-black dark:text-gray-200 '>{text1} </p>
      <p className='poppins-bold text-gray-400 '>{text2} </p>
    </div>
  )
}

export default Title