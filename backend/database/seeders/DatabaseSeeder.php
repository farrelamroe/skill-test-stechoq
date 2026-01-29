<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
   public function run(): void
    {
        $mgr = \App\Models\User::create([
            'name' => 'Manager Utama',
            'email' => 'admin@stechoq.com',
            'password' => bcrypt('password'),
            'role' => 'manager'
        ]);

        $eng1 = \App\Models\User::create([
            'name' => 'Engineer A (Frontend)',
            'email' => 'eng_a@stechoq.com',
            'password' => bcrypt('password'),
            'role' => 'engineer'
        ]);

        $eng2 = \App\Models\User::create([
            'name' => 'Engineer B (Backend)',
            'email' => 'eng_b@stechoq.com',
            'password' => bcrypt('password'),
            'role' => 'engineer'
        ]);

        $p1 = \App\Models\Project::create([
            'name' => 'Mobile App Development',
            'manager_id' => $mgr->id,
            'start_date' => now(),
            'end_date' => now()->addMonths(3),
            'status' => 'in progress'
        ]);

        \App\Models\Issue::create([
            'project_id' => $p1->id,
            'title' => 'Slicing UI Dashboard',
            'type' => 'task',
            'status' => 'in progress',
            'priority' => 4,
            'assignee_id' => $eng1->id,
            'working_hours' => 5
        ]);

        \App\Models\Project::create([
            'name' => 'Internal Secret Project',
            'manager_id' => $mgr->id,
            'start_date' => now(),
            'end_date' => now()->addMonths(1),
            'status' => 'not started'
        ]);

        $p3 = \App\Models\Project::create([
            'name' => 'API Optimization',
            'manager_id' => $mgr->id,
            'start_date' => now(),
            'end_date' => now()->addMonths(2),
            'status' => 'in progress'
        ]);

        \App\Models\Issue::create([
            'project_id' => $p3->id,
            'title' => 'Refactor SQL Queries',
            'type' => 'improvement',
            'status' => 'open',
            'priority' => 5,
            'assignee_id' => $eng2->id,
            'working_hours' => 2
        ]);
    }
}
