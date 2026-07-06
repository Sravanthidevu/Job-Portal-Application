import { Button, NumberInput, TagsInput, Textarea } from "@mantine/core";
import { content, fields } from "../../Data/PostJob";
import SelectInput from "./SelectInput";
import TextEditor from "./TextEditor";
import { isNotEmpty, useForm } from "@mantine/form";
import { getJob, postJob } from "../../Services/JobService";
import { errorNotification, successNotification } from "../../Services/NotificationService";
import {  useNavigate, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { useEffect, useState } from "react";
// import { useMediaQuery } from "@mantine/hooks";

const PostJob = () => {
    const { id } = useParams();
    const [editorData, setEditorData] = useState(content);
    const user = useSelector((state: any) => state.user);
    const navigate = useNavigate();
    const select = fields;
    useEffect(() => {
        window.scrollTo(0, 0);
        if (id !== "0") {
            getJob(id).then((res) => {
                form.setValues(res);
                setEditorData(res.description);
            }).catch((err) => {
                console.log(err);
            })
        }
        else {
            form.reset();
            setEditorData(content);
        }
    }, [id])
    const form = useForm({
        mode: 'controlled',
        validateInputOnChange: true,
        initialValues: {
            jobTitle: '',
            company: '',
            experience: '',
            jobType: '',
            location: '',
            packageOffered: '',
            skillsRequired: [],
            about: '',
            description: content
        },
        validate: {
            jobTitle: isNotEmpty("Title is requiured"),
            company: isNotEmpty("Company is requiured"),
            experience: isNotEmpty("Experience is requiured"),
            jobType: isNotEmpty("Type is requiured"),
            location: isNotEmpty("Location is requiured"),
            packageOffered: isNotEmpty("PackageOffered is requiured"),
            skillsRequired: isNotEmpty("Skills is requiured"),
            about: isNotEmpty("About is requiured"),
            description: isNotEmpty("Description is requiured"),
        }
    })
    const handlePost = () => {
        console.log(form.getValues());
        form.validate();
        if (!form.isValid()) return;
        postJob({
            ...form.getValues(), id, postedBy: user.id,
            jobStatus: "ACTIVE"
        }).then((res) => {
            successNotification("Success", "Job Posted Succesfully");
            navigate(`/posted-jobs/${res.id}`);
        }).catch((err) => {
            console.log(err);
            errorNotification("Error", err.response.data.errorMessage);
        })
    }
    const handleDraft = () => {
        postJob({
            ...form.getValues(), id, postedBy: user.id,
            jobStatus: "DRAFT"
        }).then((res) => {
            successNotification("Success", "Job Drafted Succesfully");
            navigate(`/posted-jobs/${res.id}`);
        }).catch((err) => {
            console.log(err);
            errorNotification("Error", err.response.data.errorMessage);
        })
    }
    // if (user.accountType !== "EMPLOYER") {
    //     return <Navigate to="/login" />;
    // }
    return <div className="w-4/5 bs-mx:w-[90%] md-mx:w-[95%] mx-auto">
        <div className="text-2xl font-semibold mb-5">Post a Job</div>
        <div className="flex flex-col gap-5">
            <div className="flex gap-10 md-mx:gap-5 [&>*]:w-1/2 sm-mx:[&>*]:w-full 
            sm-mx:flex-wrap">
                <SelectInput form={form} name="jobTitle" {...select[0]} />
                <SelectInput form={form} name="company" {...select[1]} />
            </div>
            <div className="flex gap-10 md-mx:gap-5 [&>*]:w-1/2 sm-mx:[&>*]:w-full 
            sm-mx:flex-wrap">
                <SelectInput form={form} name="experience" {...select[2]} />
                <SelectInput form={form} name="jobType" {...select[3]} />
            </div>
            <div className="flex gap-10 md-mx:gap-5 [&>*]:w-1/2 sm-mx:[&>*]:w-full 
            sm-mx:flex-wrap">
                <SelectInput form={form} name="location" {...select[4]} />
                <NumberInput {...form.getInputProps('packageOffered')} label="Salary" withAsterisk clampBehavior="strict" min={1} max={300}
                    placeholder="Enter Salary" hideControls />

            </div>
            <TagsInput {...form.getInputProps('skillsRequired')} withAsterisk label="Skills" placeholder="Enter skill"
                splitChars={[',', ' ', '|']} clearable acceptValueOnBlur />
            <Textarea {...form.getInputProps('about')} withAsterisk
                label="About Job" autosize minRows={2} placeholder="Enter About Job" />
        </div>
        <div className="[&_button[data-active='true']]:!text-bright-sun-400
        [&_button[data-active='true']]:!bg-bright-sun-400/20">
            <div className="text-sm font-medium">Job Description <span className="text-red-400">*</span>
            </div>
            <TextEditor form={form} data={editorData} />
        </div>
        <div className="flex gap-4">
            <Button color="bright-sun.4" onClick={handlePost} variant="light" className="!bg-yellow-500/20 !text-yellow-500">Publish Job</Button>
            <Button color="bright-sun.4" onClick={handleDraft} variant="outline">Save as Draft</Button>
        </div>
    </div>
}
export default PostJob;