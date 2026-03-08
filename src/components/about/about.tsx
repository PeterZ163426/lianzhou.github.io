import { poppins } from '@/utils/fonts';
import "./about.css";

export default function About() {
    return (
        <>
            <div className="aboutC"       style={{ marginBottom: "60px" }}
            >
                <div className="title">     ABOUT 🫥</div>
                <div className="titleGap" />
                <div className="titleSmall">This and that</div>
                <div className="containerGap" />
                <div className={`container ${poppins.className}`}>
                    <div className="leftC">
                        <div className="text">Hi, I&apos;m Lianzhou</div>
                        <br />
                        <div className="textMain">
                            I&apos;m an AI Algorithm Engineer specializing in Code Agent training.
                            Currently at Alibaba Tongyi Lab, previously at ByteDance working on 
                            Multimodal LLM post-training. My research focuses on unsupervised learning 
                            and multimodal large language models.
                        </div>
                    </div>
                    <div className="rightC">
                        <div className="text">TL;DR</div>
                        <br />
                        <div className="textMain">
                            Code Agent Training <br />
                            Multimodal LLMs
                            <br />
                            Unsupervised Learning
                        </div>
                        <div className="btnC">
                            <a
                                className="btn btn-custom btn-lg btn-about a"
                                href="#"
                            >
                                {' '}
                                Click Me{' '}
                            </a>
                            &nbsp;
                            <a
                                className="btn btn-custom-nopadding btn-about btn-resume b"
                                style={{ height: 60, width: '0px !important' }}
                                href="#"
                            >
                                {/*replace # in href tag to the url of your resume*/}
                                <i
                                    className="ri-file-download-line"
                                    style={{ fontSize: 24 }}
                                />
                            </a>
                        </div>
                    </div>
                </div>
                <div className="bottomC" />
            </div>
        </>
    );
}
