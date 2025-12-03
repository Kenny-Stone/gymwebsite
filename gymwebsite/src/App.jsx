import headerBackgroundImage from "./assets/headerImage.jpg";
import equipments from "./assets/equipments.jpg";
import womanExercising from "./assets/woman-exercising.jpg";
import { useEffect } from "react";



const Banner = () => {
  const headerBanner = `bg-[url("./assets/headerImage.jpg")]`
  return (
    <header className="md:h-150">
      <img src={headerBackgroundImage} className="dim absolute -z-100 h-100 md:h-170 top-0 w-dvw" alt="" />
      <div className="organization-name cursor-pointer font-bold pl-5 text-3xl landscape:text-8xl text-[#006E59] mt-10 mb-10">
        West Side GYM
      </div>
      <div className="short-text w-50 text-3xl md:w-120 md:text-7xl pl-6 md:pl-5 landscape:mt-10
       font-extralight text-[#ffffffac] font-[Arial,Helvetica,sans-serif]">
        We help you gain your <span className="mt-10 md:text-8xl hover:text-[#006E59] duration-1000
         ease-out font-[Monaco,Arial,Helvetica,sans-serif,'Times New Roman'] font-extrabold">confidence.</span>
      </div>
      <button className="bg-[#006E59] cursor-pointer hover:bg-[#006e5acd] hover:scale-105 duration-1000
       rounded-2xl ml-8 md:w-45 mt-10 p-3 md:p-5 text-center md:text-xl text-black font-semibold">Sign Up Now</button>
    </header>
  )
}

const AvailableEquipments = () => {
  return (
    <div className="mt-20 md:mt-18 pt-10 md:pt-10 bg-gray-50
     text-black text-center text-2xl md:text-5xl" id="equipments">OVER <span className="font-extrabold text-[#006E59] increment" data-limit="100">0</span>+ equipments available to use.
      <hr className="block text-green-500 w-1/2 h-10 translate-x-1/2" />
    </div>
  )
}
/**
 * @description Contains code to display images and description
 * This allows the user to have a peak into the gym's culture and atmosphere. And
 * the description contains a brief explanation of the image or it may be something else entirely.
 */
const Description = () => {
  const descriptionStyle = "image-description  shadow-xl rounded-2xl p-4 md:pt-25 landscape:text-2xl font-semibold";
  const descriptionTextStyle = "m-3 min-h-[75%] overflow-hidden";
  const imageStyle = "rounded-2xl shadow-xl cursor-pointer hover:brightness-50 duration-500 ease-in"
  const imageContainerStyle = "image rounded-2xl md:m-10 p-5 transition-all"
  const descriptionButtonStyle = `
  border-1 border-[#006E59] font-Arial text-lg text-black mt-6
  rounded-2xl p-3 duration-500 ease-out cursor-pointer hover:scale-120 hover:bg-[#006E59] hover:text-white`
  return (
    <section className="imagesContainer mt-5 md:mt-20 bgd-gray-300">
      <div className="description flex flex-col">
        {/* Beginning of flex elements */}
        <div className=""> {/*flex element 1 */}
          <div className="gymImages grid md:grid-cols-2 gap-x-10 gap-y-10 md:gap-y-0 grid-rows-1 relative aImage">
            <div className={imageContainerStyle}>
              <img className={`${imageStyle} hover:grayscale-50`} src={equipments} alt="An image of gym equipments" />
            </div>
            {/* contains the description of the image */}
            <div className={descriptionStyle}>
              <div className={descriptionTextStyle}>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Deserunt, unde ut laborum eligendi at assumenda
                vitae aliquam ullam earum pariatur numquam odit libero animi laudantium, similique officia. Harum, nostrum mollitia!
                Sunt magni enim aspernatur ex minus quia autem id, officia, aut quisquam distinctio unde, pariatur hic?
                Non temporibus facere nesciunt. Nihil, pariatur mollitia? Necessitatibus aliquam numquam sapiente quod totam? Incidunt.
              </div>
              <div className="description-button-container flex justify-center">
                <button className={descriptionButtonStyle}>Get Started</button>
              </div>
            </div>
          </div>
        </div>



        <div> {/*flex element 2 */}
          <div className="gymImages grid md:grid-cols-2 gap-x-10 gap-y-10 md:gap-y-0 grid-rows-1 relative aImage">

            <div className={`${imageContainerStyle} image-2`}>
              <img src={womanExercising} alt="An image of a woman exercising" className={imageStyle} />
            </div>
            <div className={descriptionStyle}>
              <div className={descriptionTextStyle}>
                Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ipsam, officia quos. Corporis pariatur explicabo sapiente
                commodi veniam quidem, nisi odit sunt et dolore sit nulla? Ratione nam recusandae eveniet ea.
                Porro, autem illo! Aspernatur a nam perferendis labore non tenetur architecto explicabo ut quod corrupti quia dolores ad
                accusamus tempora inventore cumque, rem debitis aliquam libero ullam saepe. Nisi, possimus.
              </div>
              <div className="description-button-container flex justify-center">
                <button className={descriptionButtonStyle}>Get Started</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
const Cards = () => {
  const cardStyle = `rounded-2xl min-w-60 max-w-70 shadow-2xl hover:shadow-3xl hover:scale-95 duration-700 ease-out relative`;
  const cardImageStyle = `rounded-2xl brightness-80 shadow-2xl hover:brightness-50 duration-500 ease-in cursor-pointer`;

  const cardDescriptionStyle = `cardDescription overflow-hidden absolute bottom-10 font-extrabold text-xl text-white text-center w-full`
  const cardDescriptionButton = `border border-[#006E59] font-[Arial,Helvetica] text-sm text-shadow-white mt-6 
                                  rounded-2xl p-3 duration-500 ease-out bg-[#9792926f]  cursor-pointer hover:scale-110
                                  hover:bg-[#006E59] hover:text-white`

const cardDescriptionTextStyle = `font-[cursive]`
  return (
    <div className="cardMainContainer mt-15">
      <div className="cardSectionTitle text-2xl md:text-6xl text-center">
        We offer Other Services...
      </div>
      <div className="card-container w-full flex flex-row justify-center mt-15 flex-wrap gap-5 md:gap-15">
        <div className={`card card1 ${cardStyle}`}>
          <img src="src/assets/card 1.jpg" className={cardImageStyle} alt="Card Image 1" />
          <div className={cardDescriptionStyle}>
            <div className={cardDescriptionTextStyle}>Fitness at home</div>
            <button className={cardDescriptionButton}>See More</button>
          </div>
        </div>
        <div className={`card card2 ${cardStyle}`}>
          <img src="src/assets/card 2.jpg" className={cardImageStyle} alt="Card Image 2" />
          <div className={cardDescriptionStyle}>
            <div className={cardDescriptionTextStyle}>Advanced Mirror Gym</div>
            <button className={cardDescriptionButton}>See More</button>
          </div>
        </div>
        <div className={`card card3 ${cardStyle}`}>
          <img src="src/assets/card 3.jpg" className={cardImageStyle} alt="Card Image 3" />
          <div className={cardDescriptionStyle}>
            <div className={cardDescriptionTextStyle}>The Implementation of Meaningful Customization</div>
            <button className={cardDescriptionButton}>See More</button>
          </div>
        </div>
      </div>
    </div>

  )
}


function App() {
  useEffect(() => {
    function incrementer() {
      const increments = document.querySelectorAll(".increment")
      increments.forEach(increment => {
        const limit = parseInt(increment.getAttribute("data-limit"))
        const duration = 3500;
        const interval = limit / (duration / 16)
        let current = 0

        const updateValue = () => {
          current += interval
          if (current < limit) {
            increment.textContent = Math.floor(current).toLocaleString()
            requestAnimationFrame(updateValue)
          }
          else {
            increment.textContent = limit.toLocaleString()
          }
        }

        const observer = new IntersectionObserver((entries) => {
          if (entries[0].isIntersecting) {
            updateValue()
            observer.disconnect()
          }
        })

        observer.observe(increment)
      })
      console.log("Observing")
    }
    incrementer()
  })

  return (
    <main>
      <Banner></Banner>
      <AvailableEquipments></AvailableEquipments>
      <Description></Description>
      <Cards></Cards>
    </main>
  )
}
export default App