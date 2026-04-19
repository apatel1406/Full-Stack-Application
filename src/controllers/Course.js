import {getCourseService, createCourseService, deleteCourseByIdService, toggleCourseByIdService, getCourseByIdService} from "../services/Course.service.js";

export async function listCourses(req, res){
    const courses = await getCourseService();
    res.json({count: courses.length, courses});
}


export async function createCourses(req, res){
    try{
        const {course_id, course_name, primary_teacher_user_id} = req.body;
        const course = await createCourseService({course_id, course_name, primary_teacher_user_id});
        res.status(201).json({message:"Created", course});
    } catch(err){
        res.status(400).json({error:err.message});
    } 
}


export async function removeCourse(req, res){
    const id = Number(req.params.id);
    const course = await deleteCourseByIdService(id);

    if(!course){
        return res.status(400).json({error: "Course not found"})
    }

    res.json({message:"Deleted Successfully"})
}

export async function toggleCourse(req, res){
    const id = Number(req.params.id);
    const course = await toggleCourseByIdService(id);

    if(!course){
        return res.status(400).json({error : "Course not found"});
    }
    res.json({message:"Toggled", course});

}

export async function getCourseById(req, res){
    const id = Number(req.params.id);
    const course = await getCourseByIdService(id);

    if(!course){
        return res.status(400).json({error : "Course not found"});
    }
    res.json({message:"Course found", course});
}