import Logo from "../assets/Logo.png"

const Header = ({name}) => {

    return(
        <>
        <header className="bg-linear-to-r from-red-600 to-black h-62 p-6 text-white font-sans rounded-b-4xl">
            <div className="flex items-center justify-between ">
                <div className="flex items-center space-x-4">
                    <img src={Logo} alt="BatStateU Logo" className="w-16 h-16 hover:scale-110" />
                    <div>
                        <h1 className="text-4xl font-semibold">BatStateU NEU ROTC Balayan Blog</h1>
                        <h2 className="text-md text-gray-400">Official ROTC Balayan Blog</h2>
                    </div>
                </div>

                <div>
                    <h1 className="text-lg font-medium">Hello, {name}</h1>
                </div>
            </div>

                <div>
                    <h1 className="items text-center pt-6 text-4xl font-bold">Welcome to BaStateU The NEU <br/>Balayan ROTC Blog</h1>
                    <p className="pt-2 text-center text-gray-400">Your Official BSU BALAYAN ROTC Blog Site</p>
                </div>
        </header>

        </>
    );
}

export default Header;