import HeroBg from "../assets/images/WatchHero.png"
import logo from "../assets/images/plex-logo.svg"
import styled from "styled-components"

export const LandStyle = styled.main`
    width: 100%;
    height: 95vh;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    align-items: center;
    background: url(${HeroBg});
    font-family: "Helvetica", sans-serif;
    padding: 0;
    box-sizing: border-box;
    header {
        width: 100%;
        height: 3rem;
        display: flex;
        justify-content: center;
        align-items: center;
        background: linear-gradient(to right, #000, #00000062);
        margin-top: 0.3rem;
        border-radius: 0.5rem;
        opacity: 0.9;

        nav {
            width: 95%;
            height: 100%;
            display: flex;
            justify-content: space-between;
            align-items: center;


                .input_side {
                width: 50%;
                height: 100%;
                display: flex;
                align-items: center;
                justify-content: flex-start;
                gap: 1rem;

                .logo {
                    width: 15%;
                    height: 100%;
                    display: flex;
                    justify-content: center;
                    align-items: center;


                    img {
                        transform: scale(0.5);
                    }
                }

                .input_field {
                    width: 75%;
                    height: 100%;
                    display: flex;
                    align-items: center;
                    justify-content: flex-start;
                    gap: 1rem;

                    input {
                        width: 85%;
                        height: 60%;
                        border-radius: 0.8rem;
                        background-color: transparent;
                        opacity: 0.3;
                        color: #fff;
                        border-style: none;
                        outline: none;
                        font-size: 1rem;
                        font-family: "Helvetica", sans-serif; 

                    }
                    input::placeholder {
                        color: #fff;
                        text-transform: capitalize;
                        font-size: 1rem;
                        font-family: "Helvetica", sans-serif;
                    }
                    input:focus {
                        background-color: #fff;
                    }
                }
            }
            .right_side {
                width: 50%;
                height: 100%;
                display: flex;
                justify-content: space-between;
                align-items: center;


                ul {
                    width: 60%;
                    padding: 0, 0;
                    margin: 0, 0;
                    display: flex;
                    justify-content: space-around;
                    align-items: center;


                    li {
                        color: #ffffffda;
                        list-style: none;
                        cursor: pointer;
                        text-transform: capitalize;
                        font-size: 1rem;
                    }
                }
                .line {
                    width: 1px;
                    height: 50%;
                    background-color: #fff;
                }
                .login {
                    width: 10%;
                    height: 70%;
                    min-height: max-content;
                    min-width: max-content;
                    padding: 0.5rem;
                    box-sizing: border-box;
                    display: flex;            
                    justify-content: center;
                    align-items: center;
                    background: none;
                    border-style: none;
                    color: #ffffffda;
                    border-radius: 0.5rem;
                    font-family: "Helvetica", sans-serif;
                    font-weight: 600;
                    text-transform: capitalize;
                    cursor: pointer;

                }
                .sign {
                    border-style: none;
                    border-radius: 0.8;
                    background: orange;
                    color: #000;
                }
            }
        }
    }


    article {
        /* background-color: orange; */
        width: 100%;
        height: 90%;
        display: flex;
        justify-content: center;
        align-items: center;
        

        aside.heading_text {
            /* background-color: yellow; */
            width: 90%;
           height: 80%;
           display: flex;
           flex-direction: column;
           justify-content: center;
           align-items: flex-start;

           .heading {
            /* background-color: pink; */
            h1 {
                color: white;
                font-size: 3rem;
                margin: 0 0;
                line-height: 1.2;
            }
           }


           .text {
            /* background-color: burlywood; */
            p {
                color: white;
                font-size: 1.5rem;
                line-height: 1.8;
            }
           }

           .call_to_action {
            /* background-color: bisque;  */
            .watch {
                width: 10%;
                height: 15%;
                min-height: max-content;
                min-width: max-content;
                background-color: orange;
                padding: 1rem 2rem;
                border-style: none;
                border-radius: 1.7rem;
                font-size: 1.2rem;
                color: #fff;
                cursor: pointer;
            }
           }
        }
    }
`