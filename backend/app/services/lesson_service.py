from fastapi import HTTPException
from backend.app.database import get_lessons_collection

class LessonService:
    @staticmethod
    async def get_all_lessons(module_id: str = None):
        lessons_col = get_lessons_collection()
        query = {}
        if module_id:
            query = {"moduleId": module_id}
        cursor = lessons_col.find(query).sort("lessonNumber", 1)
        lessons = await cursor.to_list(length=200)
        return [LessonService._format_lesson(l) for l in lessons]

    @staticmethod
    async def get_lessons_by_module(module_id: str):
        lessons_col = get_lessons_collection()
        category_map = {
            "python_basics": "Python Basics",
            "numpy": "NumPy",
            "pandas": "Pandas",
            "data_cleaning": "Data Cleaning",
            "statistics": "Statistics",
            "visualization": "Data Visualization",
            "machine_learning": "Machine Learning Basics"
        }
        category_name = category_map.get(module_id)
        query = {"$or": [{"moduleId": module_id}]}
        if category_name:
            query["$or"].append({"category": category_name})

        cursor = lessons_col.find(query).sort("lessonNumber", 1)
        lessons = await cursor.to_list(length=200)
        return [LessonService._format_lesson(l) for l in lessons]

    @staticmethod
    async def get_lesson_by_id(lesson_id: str):
        lessons_col = get_lessons_collection()
        lesson = await lessons_col.find_one({"lessonId": lesson_id}) or await lessons_col.find_one({"id": lesson_id}) or await lessons_col.find_one({"_id": lesson_id})
        if not lesson:
            raise HTTPException(status_code=404, detail=f"Lesson '{lesson_id}' not found")
        return LessonService._format_lesson(lesson)

    @staticmethod
    async def create_lesson(data: dict):
        lessons_col = get_lessons_collection()
        lesson_id = data.get("lessonId") or f"{data.get('moduleId', 'mod')}_l{data.get('lessonNumber', 1)}"
        doc = {
            "_id": lesson_id,
            "lessonId": lesson_id,
            **data
        }
        await lessons_col.insert_one(doc)
        return LessonService._format_lesson(doc)

    @staticmethod
    async def update_lesson(lesson_id: str, data: dict):
        lessons_col = get_lessons_collection()
        lesson = await lessons_col.find_one({"lessonId": lesson_id}) or await lessons_col.find_one({"id": lesson_id}) or await lessons_col.find_one({"_id": lesson_id})
        if not lesson:
            raise HTTPException(status_code=404, detail=f"Lesson '{lesson_id}' not found")

        update_fields = {k: v for k, v in data.items() if v is not None}
        if update_fields:
            await lessons_col.update_one({"_id": lesson["_id"]}, {"$set": update_fields})
            updated = await lessons_col.find_one({"_id": lesson["_id"]})
            return LessonService._format_lesson(updated)
        return LessonService._format_lesson(lesson)

    @staticmethod
    async def delete_lesson(lesson_id: str):
        lessons_col = get_lessons_collection()
        lesson = await lessons_col.find_one({"lessonId": lesson_id}) or await lessons_col.find_one({"id": lesson_id}) or await lessons_col.find_one({"_id": lesson_id})
        if not lesson:
            raise HTTPException(status_code=404, detail=f"Lesson '{lesson_id}' not found")

        await lessons_col.delete_one({"_id": lesson["_id"]})
        return {"success": True, "deletedLessonId": lesson_id}


    @staticmethod
    def _format_lesson(doc: dict) -> dict:
        lesson_id = doc.get("lessonId") or doc.get("id") or str(doc.get("_id"))
        title = doc.get("lessonTitle") or doc.get("title", "")
        module_id = doc.get("moduleId") or doc.get("category", "").lower().replace(" ", "_")
        category = doc.get("category") or doc.get("moduleId", "Data Science")
        concept = doc.get("lessonContent") or doc.get("concept", "")
        duration = doc.get("estimatedDuration") or doc.get("duration", "10 min")
        xp = doc.get("xpReward", 30)

        ex_code = doc.get("exampleCode", "")
        code_examples = doc.get("codeExamples") or ([{"title": "Example Code", "code": ex_code}] if ex_code else [])

        challenge = doc.get("codingChallenge") or {
            "prompt": doc.get("practicePrompt", ""),
            "starterCode": doc.get("practiceStarterCode", ""),
            "solutionAssertion": doc.get("practiceSolutionAssertion", "")
        }

        return {
            "id": lesson_id,
            "lessonId": lesson_id,
            "moduleId": module_id,
            "category": category,
            "title": title,
            "lessonTitle": title,
            "lessonNumber": doc.get("lessonNumber") or 1,
            "concept": concept,
            "lessonContent": concept,
            "exampleCode": ex_code or (code_examples[0]["code"] if code_examples and isinstance(code_examples[0], dict) and "code" in code_examples[0] else ""),
            "practicePrompt": doc.get("practicePrompt") or challenge.get("prompt", ""),
            "practiceStarterCode": doc.get("practiceStarterCode") or challenge.get("starterCode", ""),
            "practiceSolutionAssertion": doc.get("practiceSolutionAssertion") or challenge.get("solutionAssertion", ""),
            "codeExamples": code_examples,
            "codingChallenge": challenge,
            "quizQuestions": doc.get("quizQuestions", []),
            "reasoningQuestion": doc.get("reasoningQuestion"),
            "finalAssessment": doc.get("finalAssessment"),
            "duration": duration,
            "estimatedDuration": duration,
            "xpReward": xp
        }
