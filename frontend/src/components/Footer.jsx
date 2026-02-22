import React from "react";
import { FaPenAlt } from "react-icons/fa";
import { Link } from "react-router-dom";

const Footer = () => {
	return (
		<div className="w-full min-h-32 shadow-inner shadow-gray-400 flex flex-col justify-between items-start px-4 py-8 bg-[#279FF5] text-white">
			<h1 className="font-bold text-lg flex items-center gap-4">
				<span>ChatNova</span>
				<FaPenAlt fontSize={16} />
			</h1>

			<div className="flex items-center justify-start w-full p-4 flex-wrap">
				<div className="flex flex-col min-w-[280px] w-[33%] my-3">
					<h1 className="font-semibold mb-2">Contact</h1>
					<span>Nitin Rajput</span>
					<span>Rath Hamirpur, Uttar Pradesh</span>
					<span>Pincode - 210432</span>
					<a
						href="mailto:contact.nitinraj8389@gmail.com"
						className="hover:text-gray-200 hover:underline"
					>
						contact.nitinraj8389@gmail.com
					</a>
				</div>

				<div className="flex flex-col min-w-[280px] w-[33%] my-3">
					<h1 className="font-semibold mb-2">Pages</h1>
					<Link className="hover:text-gray-200 hover:underline" to={"/"}>
						ChatNova
					</Link>
					<Link className="hover:text-gray-200 hover:underline" to={"/signin"}>
						SignIn
					</Link>
					<Link className="hover:text-gray-200 hover:underline" to={"/signup"}>
						SignUp
					</Link>
					<Link className="hover:text-gray-200 hover:underline" to={"/home"}>
						Home
					</Link>
				</div>

				<div className="flex flex-col min-w-[280px] w-[33%] my-3">
					<h1 className="font-semibold mb-2">Links</h1>
					<a
						className="hover:text-gray-200 hover:underline"
						href="https://www.linkedin.com/in/nitinrajput8389/"
						target="_blank"
						rel="noreferrer"
					>
						LinkedIn
					</a>
					<a
						className="hover:text-gray-200 hover:underline"
						href="https://github.com/Nitin9838"
						target="_blank"
						rel="noreferrer"
					>
						Github
					</a>
					<a
						className="hover:text-gray-200 hover:underline"
						href="https://www.instagram.com/its_nitin_singh_rajput/"
						target="_blank"
						rel="noreferrer"
					>
						Instagram
					</a>
					<a
						className="hover:text-gray-200 hover:underline"
						href="mailto:contact.nitinraj8389@gmail.com"
					>
						E-Mail
					</a>
				</div>
			</div>

			<h1 className="font-bold text-gray-100">
				All rights reserved 2026 &copy; ChatNova
			</h1>
		</div>
	);
};

export default Footer;