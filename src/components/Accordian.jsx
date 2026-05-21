import React, { useState } from 'react'

const Accordian = () => {
    let [on,setOn] = useState(null);
    let handleFaq = (n) => {
        // setOn(!on);
        on === n ? setOn(null) : setOn(n);
    }
  return (
    <section className='py-10'>
        <div className="container">
            <div className='max-w-[600px] w-full m-auto space-y-3'>
                <div className='bg-amber-200 p-4 rounded-md'>
                    <div onClick={() => handleFaq(1)} className='flex justify-between items-center'>
                        <h2 className='text-lg font-medium'>Accordian 1</h2>
                        <span  className='text-2xl font-medium'>{on === 1 ? '-' : '+'}</span>
                    </div>
                    <p className={on === 1 ? 'block' : 'hidden'}>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Perspiciatis aperiam, eligendi error necessitatibus odio iusto.</p>
                </div>
                <div className='bg-green-200 p-4 rounded-md'>
                    <div onClick={() => handleFaq(2)} className='flex justify-between items-center'>
                        <h2 className='text-lg font-medium'>Accordian 1</h2>
                        <span  className='text-2xl font-medium'>{on === 2 ? '-' : '+'}</span>
                    </div>
                    <p className={on === 2 ? 'block' : 'hidden'}>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Perspiciatis aperiam, eligendi error necessitatibus odio iusto.</p>
                </div>
                <div className='bg-red-200 p-4 rounded-md'>
                    <div onClick={() => handleFaq(3)} className='flex justify-between items-center'>
                        <h2 className='text-lg font-medium'>Accordian 1</h2>
                        <span  className='text-2xl font-medium'>{on === 3 ? '-' : '+'}</span>
                    </div>
                    <p className={on === 3 ? 'block' : 'hidden'}>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Perspiciatis aperiam, eligendi error necessitatibus odio iusto.</p>
                </div>
                <div className='bg-indigo-200 p-4 rounded-md'>
                    <div onClick={() => handleFaq(4)} className='flex justify-between items-center'>
                        <h2 className='text-lg font-medium'>Accordian 1</h2>
                        <span  className='text-2xl font-medium'>{on === 4 ? '-' : '+'}</span>
                    </div>
                    <p className={on === 4 ? 'block' : 'hidden'}>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Perspiciatis aperiam, eligendi error necessitatibus odio iusto.</p>
                </div>
            </div>
            
        </div>
    </section>
  )
}

export default Accordian