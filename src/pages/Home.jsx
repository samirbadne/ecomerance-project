function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-orange-600 text-white text-center  ">
        <h1 className="text-4xl mb-7 font-bold">Welcome to My website</h1>
        <p className="mt-0 text-lg max-w-xl mx-auto mb-12">
      Eng. Ahmed Abdinasir waa halyey ka dhex iftiimay bulshada horumarka jecel, gaar ahaan dhinaca web development-ka. 
        </p>
      </section>

{/* About Section */}
      <div className="mt-12 flex flex-col-reverse md:flex-row items-center justify-center gap-8 px-4 max-w-6xl mx-auto">
        {/* Text Section */}
        <p className="text-black text-base leading-relaxed max-w-xl text-center md:text-left">
      "Eng. Ahmed Abdinasir waa halyey ka dhex iftiimay bulshada horumarka jecel, gaar ahaan dhinaca web development-ka. Waa maskax hal-abuur leh, karti iyo xirfad sare leh, kuna sifoobay shaqo nadiif ah, casri ah oo tayo leh. Waxqabadkiisu wuxuu tusaale u yahay jiilka soo kacaya ee raba in ay horumariyaan aqoontooda dhanka teknolojiyadda."  

Haddii aad rabto in lagu daro sawir, video, ama qaab design ah, waan kuu samayn karaa.
        </p>

        {/* Image Section */}
        <img
          className="w-64 h-64 rounded-lg object-cover"
          src="https://www.webindiamaster.com/assests/images/blog/website-development-company.jpg"
          alt="samirbadne"
        />
      </div>
    </>
  );
}

export default Home;
