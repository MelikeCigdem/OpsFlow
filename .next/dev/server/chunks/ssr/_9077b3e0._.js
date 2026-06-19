module.exports = [
"[project]/src/lib/supabaseServer.js [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getSupabaseClient",
    ()=>getSupabaseClient,
    "getSupabaseServer",
    ()=>getSupabaseServer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$supabase$2f$supabase$2d$js$2f$dist$2f$index$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@supabase/supabase-js/dist/index.mjs [app-rsc] (ecmascript) <locals>");
;
async function getSupabaseServer() {
    if (!("TURBOPACK compile-time value", "https://lunnhgixpwdstzszvnho.supabase.co") || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
        throw new Error("Supabase keys missing in env!");
    }
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$supabase$2f$supabase$2d$js$2f$dist$2f$index$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createClient"])(("TURBOPACK compile-time value", "https://lunnhgixpwdstzszvnho.supabase.co"), process.env.SUPABASE_SERVICE_ROLE_KEY);
}
async function getSupabaseClient() {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$supabase$2f$supabase$2d$js$2f$dist$2f$index$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createClient"])(("TURBOPACK compile-time value", "https://lunnhgixpwdstzszvnho.supabase.co"), ("TURBOPACK compile-time value", "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imx1bm5oZ2l4cHdkc3R6c3p2bmhvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODE1ODY5MzksImV4cCI6MjA5NzE2MjkzOX0.BT3QBpVR8f-n2NnY60aNlooBUoYiznItH-2hx8ILwoA"));
}
}),
"[project]/src/actions/task.actions.js [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/* __next_internal_action_entry_do_not_use__ [{"00fb66437dece309e9b2091d348c72010a0c617767":"getTasksClientAll","4055a9679bf1be805176d370746379de644c8a73ba":"getTasks","405c4ddaf12bf4c968257c17a0976a4de06058835f":"updateTaskClient","40764745f8570ca11e9eb1f996437f116c8a7a5158":"deleteTaskClient","4086a57f53f6d3e76a74a3c5e168578a5a8491a8fa":"getTasksClient","4093a3861b1636807337280326f7e524e0fbedd146":"createTask","40ba616f8999318ed96d3d143c4b4974946eec3378":"createTaskServer","40c7ad9717f8cc30912935afbdafa2a8574046d078":"getTaskById","40d633aebe48fab262af9941ac251283ce3b32bfaa":"createTaskClient"},"",""] */ __turbopack_context__.s([
    "createTask",
    ()=>createTask,
    "createTaskClient",
    ()=>createTaskClient,
    "createTaskServer",
    ()=>createTaskServer,
    "deleteTaskClient",
    ()=>deleteTaskClient,
    "getTaskById",
    ()=>getTaskById,
    "getTasks",
    ()=>getTasks,
    "getTasksClient",
    ()=>getTasksClient,
    "getTasksClientAll",
    ()=>getTasksClientAll,
    "updateTaskClient",
    ()=>updateTaskClient
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/server-reference.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabaseServer$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/supabaseServer.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-validate.js [app-rsc] (ecmascript)");
;
;
async function createTask({ project_id, title, assigned_to }) {
    const supabase = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabaseServer$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getSupabaseServer"])();
    const { data, error } = await supabase.from('tasks').insert([
        {
            project_id,
            title,
            assigned_to
        }
    ]).select();
    if (error) throw new Error(error.message);
    return data[0];
}
async function getTasks(project_id) {
    const supabase = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabaseServer$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getSupabaseServer"])();
    const { data, error } = await supabase.from('tasks').select('*').eq('project_id', project_id);
    if (error) throw new Error(error.message);
    return data;
}
async function getTasksClient(project_id) {
    const supabase = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabaseServer$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getSupabaseClient"])();
    const { data, error } = await supabase.from('tasks').select('*').eq('project_id', project_id);
    if (error) throw new Error(error.message);
    return data;
}
async function getTasksClientAll() {
    const supabase = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabaseServer$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getSupabaseClient"])();
    const { data, error } = await supabase.from('tasks').select('*');
    if (error) throw new Error(error.message);
    return data;
}
async function getTaskById(id) {
    if (!id) throw new Error("Task ID is required!");
    const supabase = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabaseServer$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getSupabaseServer"])();
    const { data, error } = await supabase.from('tasks').select('*').eq('id', id).single();
    if (error) throw new Error(error.message);
    return data;
}
async function createTaskClient({ project_id, title, assigned_to }) {
    const supabase = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabaseServer$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getSupabaseClient"])();
    const { data, error } = await supabase.from('tasks').insert([
        {
            project_id,
            title,
            assigned_to
        }
    ]).select();
    if (error) throw new Error(error.message);
    return data[0];
}
async function createTaskServer({ project_id, title, assigned_to }) {
    const supabase = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabaseServer$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getSupabaseServer"])();
    const { data, error } = await supabase.from('tasks').insert([
        {
            project_id,
            title,
            assigned_to
        }
    ]).select();
    if (error) throw new Error(error.message);
    return data[0];
}
async function deleteTaskClient(id) {
    if (!id) throw new Error("Task ID is required!");
    const supabase = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabaseServer$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getSupabaseClient"])();
    const { error } = await supabase.from('tasks').delete().eq('id', id);
    if (error) throw new Error(error.message);
    return {
        success: true
    };
}
async function updateTaskClient({ id, title, status, assigned_to }) {
    if (!id) throw new Error("Task ID is required!");
    const supabase = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabaseServer$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getSupabaseClient"])();
    const { data, error } = await supabase.from('tasks').update({
        title,
        status,
        assigned_to
    }).eq('id', id).select();
    if (error) throw new Error(error.message);
    return data[0];
}
;
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ensureServerEntryExports"])([
    createTask,
    getTasks,
    getTasksClient,
    getTasksClientAll,
    getTaskById,
    createTaskClient,
    createTaskServer,
    deleteTaskClient,
    updateTaskClient
]);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(createTask, "4093a3861b1636807337280326f7e524e0fbedd146", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getTasks, "4055a9679bf1be805176d370746379de644c8a73ba", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getTasksClient, "4086a57f53f6d3e76a74a3c5e168578a5a8491a8fa", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getTasksClientAll, "00fb66437dece309e9b2091d348c72010a0c617767", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getTaskById, "40c7ad9717f8cc30912935afbdafa2a8574046d078", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(createTaskClient, "40d633aebe48fab262af9941ac251283ce3b32bfaa", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(createTaskServer, "40ba616f8999318ed96d3d143c4b4974946eec3378", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(deleteTaskClient, "40764745f8570ca11e9eb1f996437f116c8a7a5158", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(updateTaskClient, "405c4ddaf12bf4c968257c17a0976a4de06058835f", null);
}),
"[project]/src/actions/comment.actions.js [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/* __next_internal_action_entry_do_not_use__ [{"405a93181babdd73e7bfd218c2ed7e853e22c62d62":"getCommentsByTaskId","406b42faebcb26e823c26ffd5d0b9ce3beb77dbeb0":"createComment","407a4013829e8d14dee87030bad66ee8c2081afdae":"deleteComment"},"",""] */ __turbopack_context__.s([
    "createComment",
    ()=>createComment,
    "deleteComment",
    ()=>deleteComment,
    "getCommentsByTaskId",
    ()=>getCommentsByTaskId
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/server-reference.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabaseServer$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/supabaseServer.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-validate.js [app-rsc] (ecmascript)");
;
;
async function getCommentsByTaskId(task_id) {
    const supabase = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabaseServer$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getSupabaseClient"])();
    const { data, error } = await supabase.from('comments').select('*').eq('task_id', task_id).order('created_at', {
        ascending: true
    });
    if (error) throw new Error(error.message);
    return data;
}
async function createComment({ task_id, user_id, content }) {
    const supabase = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabaseServer$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getSupabaseClient"])();
    const { data, error } = await supabase.from('comments').insert([
        {
            task_id,
            user_id,
            content
        }
    ]).select();
    if (error) throw new Error(error.message);
    return data[0];
}
async function deleteComment(id) {
    const supabase = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabaseServer$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getSupabaseClient"])();
    const { error } = await supabase.from('comments').delete().eq('id', id);
    if (error) throw new Error(error.message);
    return {
        success: true
    };
}
;
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ensureServerEntryExports"])([
    getCommentsByTaskId,
    createComment,
    deleteComment
]);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getCommentsByTaskId, "405a93181babdd73e7bfd218c2ed7e853e22c62d62", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(createComment, "406b42faebcb26e823c26ffd5d0b9ce3beb77dbeb0", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(deleteComment, "407a4013829e8d14dee87030bad66ee8c2081afdae", null);
}),
"[project]/.next-internal/server/app/tasks/[id]/page/actions.js { ACTIONS_MODULE0 => \"[project]/src/actions/task.actions.js [app-rsc] (ecmascript)\", ACTIONS_MODULE1 => \"[project]/src/actions/comment.actions.js [app-rsc] (ecmascript)\" } [app-rsc] (server actions loader, ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$actions$2f$task$2e$actions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/actions/task.actions.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$actions$2f$comment$2e$actions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/actions/comment.actions.js [app-rsc] (ecmascript)");
;
;
;
;
;
;
;
;
;
;
;
;
;
;
}),
"[project]/.next-internal/server/app/tasks/[id]/page/actions.js { ACTIONS_MODULE0 => \"[project]/src/actions/task.actions.js [app-rsc] (ecmascript)\", ACTIONS_MODULE1 => \"[project]/src/actions/comment.actions.js [app-rsc] (ecmascript)\" } [app-rsc] (server actions loader, ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "00fb66437dece309e9b2091d348c72010a0c617767",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$actions$2f$task$2e$actions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getTasksClientAll"],
    "4055a9679bf1be805176d370746379de644c8a73ba",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$actions$2f$task$2e$actions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getTasks"],
    "405a93181babdd73e7bfd218c2ed7e853e22c62d62",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$actions$2f$comment$2e$actions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getCommentsByTaskId"],
    "405c4ddaf12bf4c968257c17a0976a4de06058835f",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$actions$2f$task$2e$actions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["updateTaskClient"],
    "406b42faebcb26e823c26ffd5d0b9ce3beb77dbeb0",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$actions$2f$comment$2e$actions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createComment"],
    "40764745f8570ca11e9eb1f996437f116c8a7a5158",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$actions$2f$task$2e$actions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["deleteTaskClient"],
    "407a4013829e8d14dee87030bad66ee8c2081afdae",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$actions$2f$comment$2e$actions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["deleteComment"],
    "4086a57f53f6d3e76a74a3c5e168578a5a8491a8fa",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$actions$2f$task$2e$actions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getTasksClient"],
    "4093a3861b1636807337280326f7e524e0fbedd146",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$actions$2f$task$2e$actions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createTask"],
    "40ba616f8999318ed96d3d143c4b4974946eec3378",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$actions$2f$task$2e$actions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createTaskServer"],
    "40c7ad9717f8cc30912935afbdafa2a8574046d078",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$actions$2f$task$2e$actions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getTaskById"],
    "40d633aebe48fab262af9941ac251283ce3b32bfaa",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$actions$2f$task$2e$actions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createTaskClient"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f2e$next$2d$internal$2f$server$2f$app$2f$tasks$2f5b$id$5d2f$page$2f$actions$2e$js__$7b$__ACTIONS_MODULE0__$3d3e$__$225b$project$5d2f$src$2f$actions$2f$task$2e$actions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29222c$__ACTIONS_MODULE1__$3d3e$__$225b$project$5d2f$src$2f$actions$2f$comment$2e$actions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$2922$__$7d$__$5b$app$2d$rsc$5d$__$28$server__actions__loader$2c$__ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i('[project]/.next-internal/server/app/tasks/[id]/page/actions.js { ACTIONS_MODULE0 => "[project]/src/actions/task.actions.js [app-rsc] (ecmascript)", ACTIONS_MODULE1 => "[project]/src/actions/comment.actions.js [app-rsc] (ecmascript)" } [app-rsc] (server actions loader, ecmascript) <locals>');
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$actions$2f$task$2e$actions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/actions/task.actions.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$actions$2f$comment$2e$actions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/actions/comment.actions.js [app-rsc] (ecmascript)");
}),
];

//# sourceMappingURL=_9077b3e0._.js.map