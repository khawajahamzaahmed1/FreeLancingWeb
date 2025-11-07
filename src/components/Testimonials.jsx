const testimonials=()=>{
    return (
        <section id="testimonials" className="py-20 px-6 bg-gray-50">
            <div className="max-w-6xl mx:auto text-center">
                <h2 className="text-4xl font-bold mb-12 text-black">What our clints say</h2>
                <div className="grid md:grid-cols-3 gap-10">
                    <div className="p-8  bg-white shadow-lg rounded-xl border border-grap-200">
                        <p className="text-gray-700 italic mb-4"> “Amazing service! They built our website exactly how we wanted,
              and the team communicated very well.”</p>
                         <div className="font-semibold text-black">Ayesha khan</div>

                    <p className="text-gray-500 text-sm font-bold">Ceo,shopease</p>
                    </div>
                    <div className="p-8 bg-white shadow-lg rounded-xl bordee border-gray-200">
                        <p className="text-gray-700 italic mb-4">   “Their mobile app development skills are top-notch. The app is
              super smooth and performs really well.”</p>
              <h3 className="font-semibold text-black">Micheal turner</h3>
              <p className="text-gray-500 text-sm">Product maanger,FinPay</p>
                    </div>
              <div className="p-8 bg-white shadow-lg rounded-xl border border-gray-200">
                <p className="text-gray-700 italic mb-4">   “Best design agency we’ve worked with. Their UI/UX team is very
              talented, and they always deliver on time.”</p>

              <h3 className="font-semibold text-black">Sarah Williams</h3>
              <p className="text-gray-500 text-sm">Founder,Sarah Designs</p>
              </div>
                </div>
            </div>
        </section>
    )
}
export default testimonials;