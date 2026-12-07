const Card = (props) => {
  return (
    <div className='w-64 h-[90%] self-center ml-2 shrink-0'>
      <div className='h-full w-full relative overflow-hidden rounded-3xl'>
        <img
          className='h-full w-full object-cover '
          src={props.img}
        />

        <div className='absolute top-0 left-0 h-full w-full text-white flex flex-col justify-between p-3 bg-black/10'>
            <div className='h-12 w-12 rounded-full flex justify-center items-center  bg-white text-black shrink-0'>
                <h1 className='font-bold '>{props.id}</h1>
            </div>

            <div className="flex flex-col gap-4">
               <div >
                <p className=' h-32 font-medium text-sm text-shadow-white leading-snug tracking-wide'>
                    {props.intro}
                </p>
                </div>

                <div className='flex justify-between'>
                <div className='flex justify-center items-center px-7 py-2 bg-blue-500 rounded-full cursor-pointer hover:bg-blue-600 text-sm transition shrink-0'>
                    {props.tag}
                </div>
                <div className='flex justify-center items-center px-3 py-2 bg-blue-500 rounded-full mr-12 cursor-pointer hover:bg-blue-600 transition shrink-0'>
                    <i className="ri-arrow-right-line"></i>
                </div>
                </div> 
            </div>

            
        </div>
      </div>
    </div>
  )
}

export default Card