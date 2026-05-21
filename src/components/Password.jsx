import React, { useState } from 'react'
import { Eye,EyeOff} from 'lucide-react';

const Password = () => {
    let [show,setShow] = useState(false);
    let handleVisibility = () => {
        // let inp = document.querySelector('#inpPass');
        // show ? inp.type = 'text' : inp.type = 'password';
        setShow(!show);
    }
  return (
    <section className='py-10'>
        <div className="container">
            <form className='relative w-fit'>
                <input id='inpPass' className='px-3 py-2 rounded-sm bg-slate-100 border border-slate-400' type={show ? 'text' : 'password'} placeholder='Enter Your Password' />
                <span onClick={handleVisibility}  className='absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer'>{show ? <Eye /> : <EyeOff />}</span>
            </form>
        </div>
    </section>
  )
}

export default Password