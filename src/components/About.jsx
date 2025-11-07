const About=()=>{
    return(
        <section id="about" className="py-20 px-6 bg-gray-50">
            <div className="max-w-6xl mx:auto grid md:grid-cols-2 gap-12 items-center">
                
        <img
          src="https://picsum.photos/500/400?random=22"
          className="rounded-xl shadow-lg"
        />
        <div>
            <h2 className="text-4xl font-bold mb-4 text-black">About our agency</h2>
            <p className="text-gray-600 leading-relaxed mb-6">   We are a dedicated team of software engineers and designers focused on
            building high-quality digital solutions for businesses worldwide.</p>
            <p className=" text-gray-600 leading-relaxed">  From web applications to mobile apps and UI/UX design, we help brands
            grow with modern technology and strong product strategy.</p>
        </div>
            </div>
        </section>
    )
}
export default About;