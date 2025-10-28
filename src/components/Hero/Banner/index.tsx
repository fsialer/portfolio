const Banner = () => {
    return (
        <div className="flex flex-col gap-4 banner-list">
            <div className="bg-violet-500/90 flex flex-col justify-center items-start rounded-md h-10 text-emerald-100/90 w-100 banner-item">
                <div className="bg-black h-5 w-full flex justify-start items-center px-2 gap-2">
                    <span className="bg-green-700 rounded-full w-3 h-3 inline-block"></span>
                    <span className="bg-yellow-700 rounded-full w-3 h-3 inline-block"></span>
                    <span className="bg-red-700 rounded-full w-3 h-3 inline-block"></span>
                </div>
                <code className="px-2">
                    &gt;&gt; docker build -t backend:latest .
                </code>
            </div>
            <div className="bg-violet-500/90 flex flex-col justify-center items-start rounded-md h-10 text-emerald-100/90 w-100 banner-item">
                <div className="bg-black h-5 w-full flex justify-start items-center px-2 gap-2">
                    <span className="bg-green-700 rounded-full w-3 h-3 inline-block"></span>
                    <span className="bg-yellow-700 rounded-full w-3 h-3 inline-block"></span>
                    <span className="bg-red-700 rounded-full w-3 h-3 inline-block"></span>
                </div>
                <code className="px-2">
                    &gt;&gt; kubectl apply -f backend.yaml
                </code>
            </div>
            <div className="bg-violet-500/90 flex flex-col justify-center items-start rounded-md h-10 text-emerald-100/90 w-100 banner-item">
                <div className="bg-black h-5 w-full flex justify-start items-center px-2 gap-2">
                    <span className="bg-green-700 rounded-full w-3 h-3 inline-block"></span>
                    <span className="bg-yellow-700 rounded-full w-3 h-3 inline-block"></span>
                    <span className="bg-red-700 rounded-full w-3 h-3 inline-block"></span>
                </div>
                <code className="px-2">
                    &gt;&gt; javac backend.java
                </code>
            </div>
            <div className="bg-violet-500/90 flex flex-col justify-center items-start rounded-md h-10 text-emerald-100/90 w-100 banner-item">
                <div className="bg-black h-5 w-full flex justify-start items-center px-2 gap-2">
                    <span className="bg-green-700 rounded-full w-3 h-3 inline-block"></span>
                    <span className="bg-yellow-700 rounded-full w-3 h-3 inline-block"></span>
                    <span className="bg-red-700 rounded-full w-3 h-3 inline-block"></span>
                </div>
                <code className="px-2">
                    &gt;&gt; php backend.php
                </code>
            </div>
            <div className="bg-violet-500/90 flex flex-col justify-center items-start rounded-md text-emerald-100/90 w-100 banner-item">
                <div className="bg-black h-5 w-full flex justify-start items-center px-2 gap-2">
                    <span className="bg-green-700 rounded-full w-3 h-3 inline-block"></span>
                    <span className="bg-yellow-700 rounded-full w-3 h-3 inline-block"></span>
                    <span className="bg-red-700 rounded-full w-3 h-3 inline-block"></span>
                </div>
                <code className="px-2">
                    &gt;&gt; uses teams;<br />
                    &gt;&gt; select * from backend&#41; <br /> where name&#61;'Fernando';
                </code>
            </div>
            <div className="bg-violet-500/90 flex flex-col justify-center items-start rounded-md  text-emerald-100/90 w-100 banner-item">
                <div className="bg-black h-5 w-full flex justify-start items-center px-2 gap-2">
                    <span className="bg-green-700 rounded-full w-3 h-3 inline-block"></span>
                    <span className="bg-yellow-700 rounded-full w-3 h-3 inline-block"></span>
                    <span className="bg-red-700 rounded-full w-3 h-3 inline-block"></span>
                </div>
                <code className="px-2">
                    &gt;&gt; use teams;<br />
                    &gt;&gt; db.backend.find&#40;&#123;name:'Fernando'&#125;
                </code>
            </div>
            
        </div>
    )
}

export default Banner;

