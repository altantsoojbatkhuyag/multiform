"use client";

import { useState } from "react";
import { Btn } from "./button";
import { Header } from "./header";
import { Input } from "./input";
import { TwoInput } from "./page3";
import EmailPhonePage from "./emailform";

export default function Home(preview) {
  const [step, setStep] = useState(1);
  const [isClicked, setIsClicked] = useState({});
  const [formData, setFormData] = useState({
    firstName: "",
    userName: "",
    lastName: "",
  });
  const [formError, setFormError] = useState({
    firstName: "",
    userName: "",
    lastName: "",
  });

  const updateFormError = (error) => {
    setFormError((prev) => ({ ...prev, ...error }));
  };

  const onChange = (event) => {
    setFormError((prev) => ({ ...prev, [event.target.name]: "" }));
    setFormData((prev) => ({
      ...prev,
      [event.target.name]: event.target.value,
    }));
  };

  const isValidation = () => {
    const { firstName, lastName, userName } = formData;
    const newError = {};
    const isItClicked = {};
    if (firstName === "") {
      newError.firstName = "Нэрээ оруулна уу.";
      isItClicked.firstName = true;
    }
    if (lastName === "") {
      newError.lastName = "Овгоо оруулна уу.";
      isItClicked.lastName = true;
    }
    if (userName === "") {
      newError.userName = "Хэрэглэгчийн нэрээ оруулна уу.";
      isItClicked.userName = true;
    }

    const isValid = Object.keys(newError).length === 0;
    setIsClicked(isItClicked);
    updateFormError(newError);
    return isValid;
  };

  const handleNext = () => {
    setStep((s) => s + 1);
  };

  const onSubmit = () => {
    const isValid = isValidation();
    if (isValid) {
      handleNext();
    }
  };

  const handleBack = () => {
    setStep((s) => Math.max(1, s - 1));
  };

  const onFocus = (e) => {
    setIsClicked((prev) => ({ ...prev, [e.target.name]: false }));
  };

  return (
    <div className=" bg-[#F4F4F4] flex items-center justify-center h-screen">
      <div className="w-120  rounded-lg p-8 opacity-100  bg-[#FFFFFF]">
        {step === 1 && (
          <div className="">
            <Header />
            <div className="flex flex-col mt-8">
              <div className="mt-2 mb-2">
                <Input
                  label="firstname"
                  value={formData.firstName}
                  name="firstName"
                  onChange={onChange}
                  placeholder="Your First Name"
                  onFocus={onFocus}
                  isClicked={isClicked}
                  error={formError.firstName}
                />
                {!isClicked.firstName && !formError.firstName ? (
                  ""
                ) : (
                  <p className="text-red-500 text-sm">{formError.firstName}</p>
                )}
              </div>

              <div className="mt-2 mb-2">
                <Input
                  label="lastName"
                  value={formData.lastName}
                  name="lastName"
                  onChange={onChange}
                  placeholder="Your Last Name"
                  onFocus={onFocus}
                  isClicked={isClicked}
                  error={formError.lastName}
                />
                {!isClicked.lastName && !formError.lastName ? (
                  ""
                ) : (
                  <p className="text-red-500 text-sm">{formError.lastName}</p>
                )}
              </div>

              <div className="mt-2 mb-2">
                <Input
                  label="Username"
                  value={formData.userName}
                  name="userName"
                  onChange={onChange}
                  placeholder="Your Username"
                  onFocus={onFocus}
                  isClicked={isClicked}
                  error={formError.userName}
                />
                {!isClicked.userName && !formError.userName ? (
                  ""
                ) : (
                  <p className="text-red-500 text-sm">{formError.userName}</p>
                )}
              </div>

              <Btn onClick={onSubmit} />
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="">
            <EmailPhonePage
              formData={formData}
              onChange={onChange}
              onSubmit={() => onSubmit}
            />
            <div className="flex items-center mt-6 ">
              <button
                onClick={handleBack}
                className="flex items-center justify-center w-32 h-11 rounded-md transition-all duration-300 hover:opacity-80 border"
              >
                <span className="mr-2">
                  <img src="./Back.png" alt="" className="h-3" />
                </span>
                Back
              </button>
              <button
                onClick={onSubmit}
                className="flex items-center justify-center ml-2 w-101 h-11 rounded-md bg-[#121316] text-white transition-all duration-300 hover:opacity-80"
              >
                Continue 2/3
                <span className="h-6 w-6 ml-2 mt-3">
                  <img src="./Vector.png" alt="" />
                </span>
              </button>
            </div>
          </div>
        )}
        {step === 3 && (
          <div className="">
            <TwoInput
              formData={formData}
              onChange={onChange}
              onSubmit={() => onSubmit}
            />
            <div className="flex items-center mt-6 ">
              <button
                onClick={handleBack}
                className="flex items-center justify-center w-32 h-11 rounded-md transition-all duration-300 hover:opacity-80 border"
              >
                <span className="mr-2">
                  <img src="./Back.png" alt="" className="h-3" />
                </span>
                Back
              </button>
              <button
                onClick={onSubmit}
                className="flex items-center justify-center ml-2 w-101 h-11 rounded-md bg-[#121316] text-white transition-all duration-300 hover:opacity-80"
              >
                Continue 3/3
                <span className="h-6 w-6 ml-2 mt-3">
                  <img src="./Vector.png" alt="" />
                </span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
