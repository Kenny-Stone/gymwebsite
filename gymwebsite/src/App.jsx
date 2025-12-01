import headerBackgroundImage from "./assets/headerImage.jpg";
import equipments from "./assets/equipments.jpg";
import womanExercising from "./assets/woman-exercising.jpg";


const descriptionStyle = "image-description  rounded-2xl p-4 md:pt-25 landscape:text-2xl font-semibold";
const imageStyle = "rounded-2xl cursor-pointer hover:brightness-50 duration-500 ease-in"
const imageContainerStyle = "image rounded-2xl md:m-10 p-5 transition-all"
const Banner = () => {
  const headerBanner = `bg-[url("./assets/headerImage.jpg")]`
  return (
    <header className="md:h-150 w-dvw`">
      <img src={headerBackgroundImage} className="dim absolute -z-100 h-100 md:h-170 top-0 w-dvw" alt="" />
      <div className="organization-name cursor-pointer font-bold pl-5 text-3xl landscape:text-8xl text] mt-10 mb-10">
        West Side GYM
      </div>
      <div className="short-text w-50 text-3xl md:w-120 md:text-7xl pl-6 md:pl-5 landscape:mt-10
       font-extralight text-[#ffffffac] font-[Arial,Helvetica,sans-serif]">
        We help you gain your <span className="mt-10 md:text-8xl hover:text-[#006E59] duration-500
         ease-out font-[Monaco,Arial,Helvetica,sans-serif,'Times New Roman'] font-extrabold">confidence.</span>
      </div>
      <button className="bg-[#006E59] cursor-pointer hover:bg-[#006e5acd] duration-500
       rounded-2xl ml-8 md:w-45 mt-10 p-3 md:p-5 text-center md:text-xl text-black font-semibold">Sign Up Now</button>
    </header>
  )
}

const AvailableEquipments = () => {
  return (
    <div className="mt-20 md:mt-18 pt-10 md:pt-10 bg-gray-300
     text-black text-center text-2xl md:text-5xl" id="equipments">OVER <span className="font-extrabold text-[#006E59]" data-Target="100">100</span>+ equipments available to use.
      <hr className="block text-green-500 w-1/2 h-10 translate-x-1/2" />
    </div>
  )
}

const ImagesOfGym = () => {
  return (
    <section className="imagesContainer mt-5 md:mt-20 bgd-gray-300">
      <div className="gymImages grid md:grid-cols-2 gap-x-10 gap-y-10 md:gap-y-0 grid-rows-1 relative aImage">
        <div className={imageContainerStyle}>
          <img className={`${imageStyle} hover:grayscale-50`} src={equipments} alt="An image of gym equipments"  aria-/>
        </div>
        {/* contains the description of the image */}
        <div className={descriptionStyle}>
          Lorem ipsum dolor sit, amet consectetur adipisicing elit. Deserunt, unde ut laborum eligendi at assumenda
          vitae aliquam ullam earum pariatur numquam odit libero animi laudantium, similique officia. Harum, nostrum mollitia!
          Sunt magni enim aspernatur ex minus quia autem id, officia, aut quisquam distinctio unde, pariatur hic?
          Non temporibus facere nesciunt. Nihil, pariatur mollitia? Necessitatibus aliquam numquam sapiente quod totam? Incidunt.
        </div>
        
        <div className={`${imageContainerStyle} image-2`}>
          <img src={womanExercising} alt="An image of a woman exercising" className={imageStyle} />
        </div>
        <div className={descriptionStyle}>
          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ipsam, officia quos. Corporis pariatur explicabo sapiente
          commodi veniam quidem, nisi odit sunt et dolore sit nulla? Ratione nam recusandae eveniet ea.
          Porro, autem illo! Aspernatur a nam perferendis labore non tenetur architecto explicabo ut quod corrupti quia dolores ad
          accusamus tempora inventore cumque, rem debitis aliquam libero ullam saepe. Nisi, possimus.
        </div>
      </div>
    </section>
  )
}



function App() {
  return (
    <main>
      <Banner></Banner>
      <AvailableEquipments></AvailableEquipments>
      <ImagesOfGym></ImagesOfGym>
    </main>
  )
}
export default App