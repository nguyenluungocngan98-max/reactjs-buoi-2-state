function Content1({ glass }) {
    return (
        <div className="flex justify-center gap-10 items-center">
            {/* Model ben trai */}
            <div className="relative">
                <img src="/model.jpg" alt="model-try" className="w-72" />


                {/* kinh mat */}
                <img
                    src={glass.url}
                    alt="glass"
                    className="absolute top-[90px] left-1/2 -translate-x-1/2 w-40 opacity-80" />

                {/* Mo ta */}
                <div className=" absolute bottom-0 w-full bg-orange-400/7 p-3 text-white">
                    <h3 className=" font-bold text-sm text-purple">
                        {glass.name}
                    </h3>
                    <p className="text-sm mt-1">
                        {glass.desc}
                    </p>
                </div>
            </div>
            {/* Model ben phai */}
            <div className="">
                <img
                    src="/model.jpg"
                    alt="model-origin"
                    className="w-72" />
            </div>
        </div>
    );
}
export default Content1;