import React, { useState } from 'react'
import {Heart} from 'lucide-react';
const LikeCount = () => {
    let [like,setLike] = useState(false);
    let [count,setCount] = useState(0);
    let handleLike = () => {
        // setCount(res => count++);
        like ? setCount(count - 1) : setCount(count + 1);
        setLike(!like);
        // setCount(like++)
    }
    console.log('liked :', count);
  return (
    <section className='py-10'>
        <div className="container">
            <button onClick={handleLike} className={like ?  'text-red-600' : 'text-slate-700'}><Heart /></button>
            <p>Liked Count : {count}</p>
        </div>
    </section>
  )
}

export default LikeCount