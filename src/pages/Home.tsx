import backgroundImage from '../assets/pictures/background-2.jpg';

const Home = () => (
  <div className="w-full bg-fixed bg-center bg-cover"
           style={{ backgroundImage: `url(${backgroundImage})` }}>
    <p className='text-white text-6xl font-bold text-center my-20'>
      Wherever in California<br />
      You Ride is Safe  <br />
      Whenever.
    </p>

    <div className='flex justify-center gap-4 my-10'>
      <button>button 1</button>
      <button>button 2</button>
    </div>

    <div>
      <p className='bg-white text-black rounded-md p-2 text-lg text-center mt-16 mb-8 mx-8'>
        <input type="text" placeholder='time' />
        <input type="text" placeholder='time' />
        <input type="text" placeholder='time' />
        <input type="text" placeholder='time' />
      </p>
    </div>
  </div>
);

export default Home;