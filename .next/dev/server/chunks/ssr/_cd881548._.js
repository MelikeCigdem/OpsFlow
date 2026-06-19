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
"[project]/src/actions/project.actions.js [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/* __next_internal_action_entry_do_not_use__ [{"00176aaa985a11d73c4b3b3309a6330629dcc283fa":"getProjectsServer","001ca8cd9a71c2285559fc5f35e31a2fa267ef301d":"getProjectsClient","007f361fa6d9aeb22457725a2500b8740a6d6f58df":"getProjects","403da3ab6929f7859156503a557d2352a7bbbdd3da":"updateProjectClient","40403045ae1043d87a2594ba920bce76d127d1738e":"getTasksByProjectId","4045c6cd92a4b5d1a524310c43adda67b4b88cce18":"deleteProjectClient","40b774e340a9a5f02c13d7c50de58f63e3a673f86f":"createProjectClient","40b94fafd273f89fcc116aed2a1294075ac7583ad9":"createProjectServer","40e59024ce5eb087e98639328c620946dad3e99e9a":"getProjectById"},"",""] */ __turbopack_context__.s([
    "createProjectClient",
    ()=>createProjectClient,
    "createProjectServer",
    ()=>createProjectServer,
    "deleteProjectClient",
    ()=>deleteProjectClient,
    "getProjectById",
    ()=>getProjectById,
    "getProjects",
    ()=>getProjects,
    "getProjectsClient",
    ()=>getProjectsClient,
    "getProjectsServer",
    ()=>getProjectsServer,
    "getTasksByProjectId",
    ()=>getTasksByProjectId,
    "updateProjectClient",
    ()=>updateProjectClient
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/server-reference.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabaseServer$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/supabaseServer.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-validate.js [app-rsc] (ecmascript)");
;
;
async function getProjectsServer() {
    const supabase = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabaseServer$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getSupabaseServer"])();
    const { data, error } = await supabase.from("projects").select("*");
    if (error) throw new Error(error.message);
    return data;
}
async function getProjects() {
    return getProjectsServer();
}
async function getProjectsClient() {
    const supabase = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabaseServer$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getSupabaseClient"])();
    const { data, error } = await supabase.from("projects").select("*");
    if (error) throw new Error(error.message);
    return data;
}
async function getProjectById(id) {
    if (!id) throw new Error("Project ID is required!");
    const supabase = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabaseServer$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getSupabaseServer"])();
    const { data, error } = await supabase.from("projects").select("*").eq("id", id).single();
    if (error) throw new Error(error.message);
    return data;
}
async function getTasksByProjectId(projectId) {
    if (!projectId) throw new Error("Project ID is required!");
    const supabase = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabaseServer$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getSupabaseServer"])();
    const { data, error } = await supabase.from("tasks").select("*").eq("project_id", projectId);
    if (error) throw new Error(error.message);
    return data;
}
async function createProjectClient({ name, description }) {
    const supabase = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabaseServer$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getSupabaseClient"])();
    const { data, error } = await supabase.from("projects").insert([
        {
            name,
            description
        }
    ]).select();
    if (error) throw new Error(error.message);
    return data[0];
}
async function createProjectServer({ name, description }) {
    const supabase = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabaseServer$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getSupabaseServer"])();
    const { data, error } = await supabase.from("projects").insert([
        {
            name,
            description
        }
    ]).select();
    if (error) throw new Error(error.message);
    return data[0];
}
async function deleteProjectClient(id) {
    if (!id) throw new Error("Project ID is required!");
    const supabase = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabaseServer$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getSupabaseClient"])();
    const { error } = await supabase.from("projects").delete().eq("id", id);
    if (error) throw new Error(error.message);
    return {
        success: true
    };
}
async function updateProjectClient({ id, name, description }) {
    if (!id) throw new Error("Project ID is required!");
    const supabase = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabaseServer$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getSupabaseClient"])();
    const { data, error } = await supabase.from("projects").update({
        name,
        description
    }).eq("id", id).select();
    if (error) throw new Error(error.message);
    return data[0];
}
;
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ensureServerEntryExports"])([
    getProjectsServer,
    getProjects,
    getProjectsClient,
    getProjectById,
    getTasksByProjectId,
    createProjectClient,
    createProjectServer,
    deleteProjectClient,
    updateProjectClient
]);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getProjectsServer, "00176aaa985a11d73c4b3b3309a6330629dcc283fa", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getProjects, "007f361fa6d9aeb22457725a2500b8740a6d6f58df", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getProjectsClient, "001ca8cd9a71c2285559fc5f35e31a2fa267ef301d", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getProjectById, "40e59024ce5eb087e98639328c620946dad3e99e9a", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(getTasksByProjectId, "40403045ae1043d87a2594ba920bce76d127d1738e", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(createProjectClient, "40b774e340a9a5f02c13d7c50de58f63e3a673f86f", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(createProjectServer, "40b94fafd273f89fcc116aed2a1294075ac7583ad9", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(deleteProjectClient, "4045c6cd92a4b5d1a524310c43adda67b4b88cce18", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(updateProjectClient, "403da3ab6929f7859156503a557d2352a7bbbdd3da", null);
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
"[project]/.next-internal/server/app/projects/[id]/page/actions.js { ACTIONS_MODULE0 => \"[project]/src/actions/project.actions.js [app-rsc] (ecmascript)\", ACTIONS_MODULE1 => \"[project]/src/actions/task.actions.js [app-rsc] (ecmascript)\" } [app-rsc] (server actions loader, ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$actions$2f$project$2e$actions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/actions/project.actions.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$actions$2f$task$2e$actions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/actions/task.actions.js [app-rsc] (ecmascript)");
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
"[project]/.next-internal/server/app/projects/[id]/page/actions.js { ACTIONS_MODULE0 => \"[project]/src/actions/project.actions.js [app-rsc] (ecmascript)\", ACTIONS_MODULE1 => \"[project]/src/actions/task.actions.js [app-rsc] (ecmascript)\" } [app-rsc] (server actions loader, ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "00176aaa985a11d73c4b3b3309a6330629dcc283fa",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$actions$2f$project$2e$actions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getProjectsServer"],
    "001ca8cd9a71c2285559fc5f35e31a2fa267ef301d",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$actions$2f$project$2e$actions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getProjectsClient"],
    "007f361fa6d9aeb22457725a2500b8740a6d6f58df",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$actions$2f$project$2e$actions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getProjects"],
    "403da3ab6929f7859156503a557d2352a7bbbdd3da",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$actions$2f$project$2e$actions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["updateProjectClient"],
    "40403045ae1043d87a2594ba920bce76d127d1738e",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$actions$2f$project$2e$actions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getTasksByProjectId"],
    "4045c6cd92a4b5d1a524310c43adda67b4b88cce18",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$actions$2f$project$2e$actions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["deleteProjectClient"],
    "40764745f8570ca11e9eb1f996437f116c8a7a5158",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$actions$2f$task$2e$actions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["deleteTaskClient"],
    "40b774e340a9a5f02c13d7c50de58f63e3a673f86f",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$actions$2f$project$2e$actions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createProjectClient"],
    "40b94fafd273f89fcc116aed2a1294075ac7583ad9",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$actions$2f$project$2e$actions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createProjectServer"],
    "40d633aebe48fab262af9941ac251283ce3b32bfaa",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$actions$2f$task$2e$actions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createTaskClient"],
    "40e59024ce5eb087e98639328c620946dad3e99e9a",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$actions$2f$project$2e$actions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getProjectById"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f2e$next$2d$internal$2f$server$2f$app$2f$projects$2f5b$id$5d2f$page$2f$actions$2e$js__$7b$__ACTIONS_MODULE0__$3d3e$__$225b$project$5d2f$src$2f$actions$2f$project$2e$actions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29222c$__ACTIONS_MODULE1__$3d3e$__$225b$project$5d2f$src$2f$actions$2f$task$2e$actions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$2922$__$7d$__$5b$app$2d$rsc$5d$__$28$server__actions__loader$2c$__ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i('[project]/.next-internal/server/app/projects/[id]/page/actions.js { ACTIONS_MODULE0 => "[project]/src/actions/project.actions.js [app-rsc] (ecmascript)", ACTIONS_MODULE1 => "[project]/src/actions/task.actions.js [app-rsc] (ecmascript)" } [app-rsc] (server actions loader, ecmascript) <locals>');
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$actions$2f$project$2e$actions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/actions/project.actions.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$actions$2f$task$2e$actions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/actions/task.actions.js [app-rsc] (ecmascript)");
}),
];

//# sourceMappingURL=_cd881548._.js.map