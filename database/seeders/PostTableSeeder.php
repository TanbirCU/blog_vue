<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Post;
use App\Models\User;
use App\Models\Category;
use Faker\Factory as Faker;
use Illuminate\Support\Str;

class PostTableSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
       $faker = Faker::create();

        $userIds = User::pluck('id')->toArray();
        $categoryIds = Category::pluck('id')->toArray();

        // 20 fake posts
        for ($i = 1; $i <= 20; $i++) {
            $title = $faker->sentence(6);

            Post::create([
                'user_id'     => $faker->randomElement($userIds),
                'category_id' => $faker->randomElement($categoryIds),
                'title'       => $title,
                'content'     => $faker->paragraph(8),
                'thumbnail'   => $faker->imageUrl(640, 480, 'posts', true), // fake image url
                'status'      => $faker->randomElement(['draft', 'published', 'archived']),
            ]);
        }
    }
    
}

   
