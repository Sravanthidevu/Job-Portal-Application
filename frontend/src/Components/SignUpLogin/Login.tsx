import { Button, LoadingOverlay, PasswordInput, TextInput } from "@mantine/core";
import { IconAt, IconLock } from "@tabler/icons-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginValidation } from "../../Services/FromValidation";
import { useDispatch } from "react-redux";
import { setUser } from "../../Slices/UserSlice";
import { useDisclosure } from "@mantine/hooks";
import ResetPassword from "./ResetPassword";
import { errorNotification, successNotification } from "../../Services/NotificationService";
import { setJwt } from "../../Slices/JwtSlice";
import { loginUser } from "../../Services/AuthService";
import { jwtDecode } from "jwt-decode";


const Login = () => {
    const form = {
        email: "",
        password: "",
    }
    const [loading, setLoading] = useState(false);
    const dispatch = useDispatch();
    const [opened, { open, close }] = useDisclosure(false);
    const [data, setData] = useState<{ [key: string]: string }>(form);
    const [formError, setFormError] = useState<{ [key: string]: string }>(form);
    const navigate = useNavigate();
    const handleChange = (event: any) => {
        setFormError({ ...formError, [event.target.name]: "" });
        setData({ ...data, [event.target.name]: event.target.value })
    }
    const handleSubmit = () => {
        let valid = true, newFormError: { [key: string]: string } = {};
        for (let key in data) {
            newFormError[key] = loginValidation(key, data[key]);
            if (newFormError[key]) valid = false;
        }
        setFormError(newFormError);
        if (valid) {
            setLoading(true);
            loginUser(data).then((res) => {
                successNotification("Login Successful", "Redirecting to Home page...");
                    dispatch(setJwt(res.jwt));
                    const decoded=jwtDecode(res.jwt);
                    dispatch(setUser({...decoded,email:decoded.sub}));
                setTimeout(() => {
                    navigate("/");
                }, 4000)
            }).catch((err) => {
                console.log(err);
                errorNotification("Login Failed",err.response.data.errorMessage);
            });

        }

    }
    return <><LoadingOverlay
        visible={loading}
        zIndex={1000}
        overlayProps={{ radius: 'sm', blur: 2 }}
        loaderProps={{ color: 'bright-sun.4', type: 'bars' }}
    /><div className="w-1/2 md-mx:w-full px-20 bs-mx:px-10 md-mx:px-5 flex flex-col justify-center gap-3">
            <div className="text-2xl font-semibold">Login </div>
            <TextInput value={data.email} error={formError.email} onChange={handleChange} name="email" withAsterisk leftSection={<IconAt size={16} />} label="Email" placeholder="Your email" />
            <PasswordInput value={data.password} error={formError.password} onChange={handleChange} name="password" withAsterisk leftSection={<IconLock size={16} />} label="Passwoord" placeholder="password" />
            <Button loading={loading} onClick={handleSubmit} autoContrast variant="filled">Login </Button>
            <div className="mx-auto"> Don't have an account ? <span className="text-bright-sun-400
        hover:underline cursor-pointer" onClick={() => {
                    navigate("/signup"); setFormError(form);
                    setData(form)
                }}>SignUp</span></div>
            <div onClick={open} className="text-bright-sun-400 hover:underline cursor-pointer text-center">Forget Password?</div>
        </div>
        <ResetPassword opened={opened} close={close} />
    </>
}
export default Login;