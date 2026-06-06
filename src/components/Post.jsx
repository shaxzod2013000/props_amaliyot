const Post = ({ img, info, bgColor, borderColor, price }) => {
  return (
    <div className={`w-[300px] h-[500px] border-2 rounded-3xl overflow-hidden ${bgColor} ${borderColor} flex flex-col content-center items-center gap-2.5 text-black font-bold text-slate-800 text-[20px] p-7 text-center`}>
        <img className="rounded-[20px]" src={img} alt="" />
        <p>{info}</p>
        <p className="font-bold text-lg mt-auto text-slate-800">{price}</p>
        <button className="w-full py-[10px] bg-blue-600 text-white  rounded-xl cursor-pointer">
          add to cart
        </button>

    </div>
  )
}

export default Post
