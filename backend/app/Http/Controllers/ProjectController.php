<?php

namespace App\Http\Controllers;

use App\Models\Project;
use App\Models\Issue;
use App\Models\User;
use Illuminate\Http\Request;

class ProjectController extends Controller
{
    public function index(Request $request) {
        $role = $request->header('X-User-Role', 'manager');
        $userId = $request->header('X-User-Id');

        if ($role === 'manager') {
            return Project::with('manager')->withCount('issues')->get();
        }

        return Project::whereHas('issues', fn($q) => $q->where('assignee_id', $userId))
                      ->with('manager')->withCount('issues')->get();
    }

    public function show($id) {
        return Project::with(['manager', 'issues.assignee'])->findOrFail($id);
    }

    public function storeIssue(Request $request) {
        if ($request->header('X-User-Role') !== 'manager') {
            return response()->json(['message' => 'Unauthorized: Only Manager can create issues'], 403);
        }

        $validated = $request->validate([
            'project_id' => 'required|exists:projects,id',
            'title' => 'required|string|max:255',
            'type' => 'required|in:bug,task,improvement',
            'priority' => 'required|integer|min:1|max:5',
            'assignee_id' => 'required|exists:users,id',
            'status' => 'required|in:open,in progress,done'
        ]);

        $issue = Issue::create($validated + ['working_hours' => 0]);
        return response()->json($issue, 201);
    }

    public function updateIssue(Request $request, $id) {
        $issue = Issue::findOrFail($id);
        $role = $request->header('X-User-Role');
        $userId = $request->header('X-User-Id');

        if ($role === 'engineer' && $issue->assignee_id != $userId) {
            return response()->json(['message' => 'You can only update your assigned issues'], 403);
        }

        $issue->update($request->only(['status', 'working_hours']));
        return response()->json($issue);
    }

    public function getUsers() {
        return User::all();
    }
}