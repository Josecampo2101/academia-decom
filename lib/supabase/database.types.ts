export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      academic_activities: {
        Row: {
          grade_weight: number
          activity_type: string
          course_id: string
          created_at: string
          created_by: string
          description: string | null
          district_id: string
          due_at: string | null
          id: string
          instructions: string
          lesson_id: string
          max_attempts: number
          module_id: string
          published_at: string | null
          response_type: string
          status: string
          title: string
          total_points: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          grade_weight?: number
          activity_type?: string
          course_id: string
          created_at?: string
          created_by: string
          description?: string | null
          district_id: string
          due_at?: string | null
          id?: string
          instructions: string
          lesson_id: string
          max_attempts?: number
          module_id: string
          published_at?: string | null
          response_type?: string
          status?: string
          title: string
          total_points?: number
          updated_at?: string
        }
        Update: {
          grade_weight?: number
          activity_type?: string
          course_id?: string
          created_at?: string
          created_by?: string
          description?: string | null
          district_id?: string
          due_at?: string | null
          id?: string
          instructions?: string
          lesson_id?: string
          max_attempts?: number
          module_id?: string
          published_at?: string | null
          response_type?: string
          status?: string
          title?: string
          total_points?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "academic_activities_course_district_fk"
            columns: ["course_id", "district_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id", "district_id"]
          },
          {
            foreignKeyName: "academic_activities_district_id_fkey"
            columns: ["district_id"]
            isOneToOne: false
            referencedRelation: "districts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "academic_activities_lesson_district_fk"
            columns: ["lesson_id", "district_id"]
            isOneToOne: false
            referencedRelation: "lessons"
            referencedColumns: ["id", "district_id"]
          },
          {
            foreignKeyName: "academic_activities_module_district_fk"
            columns: ["module_id", "district_id"]
            isOneToOne: false
            referencedRelation: "course_modules"
            referencedColumns: ["id", "district_id"]
          },
        ]
      }
      academic_activity_assignments: {
        Row: {
          activity_id: string
          assigned_at: string
          assigned_by: string
          district_id: string
          due_at: string | null
          enrollment_id: string
          id: string
          status: string
        }
        ComputedFields: never
        Insert: {
          activity_id: string
          assigned_at?: string
          assigned_by: string
          district_id: string
          due_at?: string | null
          enrollment_id: string
          id?: string
          status?: string
        }
        Update: {
          activity_id?: string
          assigned_at?: string
          assigned_by?: string
          district_id?: string
          due_at?: string | null
          enrollment_id?: string
          id?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "academic_activity_assignments_activity_fk"
            columns: ["activity_id", "district_id"]
            isOneToOne: false
            referencedRelation: "academic_activities"
            referencedColumns: ["id", "district_id"]
          },
          {
            foreignKeyName: "academic_activity_assignments_district_id_fkey"
            columns: ["district_id"]
            isOneToOne: false
            referencedRelation: "districts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "academic_activity_assignments_enrollment_id_fkey"
            columns: ["enrollment_id"]
            isOneToOne: false
            referencedRelation: "course_enrollments"
            referencedColumns: ["id"]
          },
        ]
      }
      academic_activity_rubric_criteria: {
        Row: {
          activity_id: string
          created_at: string
          description: string | null
          district_id: string
          id: string
          max_points: number
          sort_order: number
          title: string
        }
        ComputedFields: never
        Insert: {
          activity_id: string
          created_at?: string
          description?: string | null
          district_id: string
          id?: string
          max_points: number
          sort_order?: number
          title: string
        }
        Update: {
          activity_id?: string
          created_at?: string
          description?: string | null
          district_id?: string
          id?: string
          max_points?: number
          sort_order?: number
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "academic_activity_rubric_activity_fk"
            columns: ["activity_id", "district_id"]
            isOneToOne: false
            referencedRelation: "academic_activities"
            referencedColumns: ["id", "district_id"]
          },
        ]
      }
      academic_activity_submission_files: {
        Row: {
          activity_id: string
          created_at: string
          district_id: string
          file_name: string
          id: string
          mime_type: string
          size_bytes: number
          storage_path: string
          submission_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          activity_id: string
          created_at?: string
          district_id: string
          file_name: string
          id?: string
          mime_type: string
          size_bytes: number
          storage_path: string
          submission_id: string
          user_id: string
        }
        Update: {
          activity_id?: string
          created_at?: string
          district_id?: string
          file_name?: string
          id?: string
          mime_type?: string
          size_bytes?: number
          storage_path?: string
          submission_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "academic_activity_submission_files_submission_fk"
            columns: ["submission_id", "activity_id", "district_id", "user_id"]
            isOneToOne: false
            referencedRelation: "academic_activity_submissions"
            referencedColumns: ["id", "activity_id", "district_id", "user_id"]
          },
        ]
      }
      academic_activity_submission_reviews: {
        Row: {
          activity_id: string
          attempt_number: number
          awarded_points: number | null
          created_at: string
          district_id: string
          feedback: string | null
          id: string
          reviewed_at: string
          reviewed_by: string
          rubric_scores: NonNullable<Json>
          status: string
          submission_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          activity_id: string
          attempt_number: number
          awarded_points?: number | null
          created_at?: string
          district_id: string
          feedback?: string | null
          id?: string
          reviewed_at?: string
          reviewed_by: string
          rubric_scores?: NonNullable<Json>
          status: string
          submission_id: string
          user_id: string
        }
        Update: {
          activity_id?: string
          attempt_number?: number
          awarded_points?: number | null
          created_at?: string
          district_id?: string
          feedback?: string | null
          id?: string
          reviewed_at?: string
          reviewed_by?: string
          rubric_scores?: NonNullable<Json>
          status?: string
          submission_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "academic_activity_submission_reviews_submission_fk"
            columns: ["submission_id", "activity_id", "district_id", "user_id"]
            isOneToOne: false
            referencedRelation: "academic_activity_submissions"
            referencedColumns: ["id", "activity_id", "district_id", "user_id"]
          },
        ]
      }
      academic_activity_submissions: {
        Row: {
          activity_id: string
          assignment_id: string
          attempt_number: number
          awarded_points: number | null
          created_at: string
          district_id: string
          enrollment_id: string
          external_url: string | null
          feedback: string | null
          id: string
          response_text: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          rubric_scores: NonNullable<Json>
          status: string
          submitted_at: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          activity_id: string
          assignment_id: string
          attempt_number: number
          awarded_points?: number | null
          created_at?: string
          district_id: string
          enrollment_id: string
          external_url?: string | null
          feedback?: string | null
          id?: string
          response_text?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          rubric_scores?: NonNullable<Json>
          status?: string
          submitted_at?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          activity_id?: string
          assignment_id?: string
          attempt_number?: number
          awarded_points?: number | null
          created_at?: string
          district_id?: string
          enrollment_id?: string
          external_url?: string | null
          feedback?: string | null
          id?: string
          response_text?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          rubric_scores?: NonNullable<Json>
          status?: string
          submitted_at?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "academic_activity_submissions_assignment_fk"
            columns: [
              "assignment_id",
              "activity_id",
              "enrollment_id",
              "district_id",
            ]
            isOneToOne: false
            referencedRelation: "academic_activity_assignments"
            referencedColumns: [
              "id",
              "activity_id",
              "enrollment_id",
              "district_id",
            ]
          },
        ]
      }
      academic_assessment_attempts: {
        Row: {
          assessment_id: string
          attempt_number: number
          created_at: string
          district_id: string
          enrollment_id: string
          expires_at: string | null
          graded_at: string | null
          id: string
          manual_pending: number
          objective_earned: number
          passed: boolean | null
          score_percent: number | null
          started_at: string | null
          status: string
          submitted_at: string
          total_possible: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          assessment_id: string
          attempt_number: number
          created_at?: string
          district_id: string
          enrollment_id: string
          expires_at?: string | null
          graded_at?: string | null
          id?: string
          manual_pending?: number
          objective_earned?: number
          passed?: boolean | null
          score_percent?: number | null
          started_at?: string | null
          status?: string
          submitted_at?: string
          total_possible: number
          user_id: string
        }
        Update: {
          assessment_id?: string
          attempt_number?: number
          created_at?: string
          district_id?: string
          enrollment_id?: string
          expires_at?: string | null
          graded_at?: string | null
          id?: string
          manual_pending?: number
          objective_earned?: number
          passed?: boolean | null
          score_percent?: number | null
          started_at?: string | null
          status?: string
          submitted_at?: string
          total_possible?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "academic_assessment_attempts_assessment_district_fk"
            columns: ["assessment_id", "district_id"]
            isOneToOne: false
            referencedRelation: "academic_assessments"
            referencedColumns: ["id", "district_id"]
          },
          {
            foreignKeyName: "academic_assessment_attempts_assessment_id_fkey"
            columns: ["assessment_id"]
            isOneToOne: false
            referencedRelation: "academic_assessments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "academic_assessment_attempts_district_id_fkey"
            columns: ["district_id"]
            isOneToOne: false
            referencedRelation: "districts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "academic_assessment_attempts_enrollment_id_fkey"
            columns: ["enrollment_id"]
            isOneToOne: false
            referencedRelation: "course_enrollments"
            referencedColumns: ["id"]
          },
        ]
      }
      academic_assessment_questions: {
        Row: {
          assessment_id: string
          created_at: string
          district_id: string
          id: string
          options: NonNullable<Json>
          points: number
          prompt: string
          question_type: string
          sort_order: number
        }
        ComputedFields: never
        Insert: {
          assessment_id: string
          created_at?: string
          district_id: string
          id?: string
          options?: NonNullable<Json>
          points?: number
          prompt: string
          question_type: string
          sort_order?: number
        }
        Update: {
          assessment_id?: string
          created_at?: string
          district_id?: string
          id?: string
          options?: NonNullable<Json>
          points?: number
          prompt?: string
          question_type?: string
          sort_order?: number
        }
        Relationships: [
          {
            foreignKeyName: "academic_assessment_questions_assessment_fk"
            columns: ["assessment_id", "district_id"]
            isOneToOne: false
            referencedRelation: "academic_assessments"
            referencedColumns: ["id", "district_id"]
          },
          {
            foreignKeyName: "academic_assessment_questions_district_id_fkey"
            columns: ["district_id"]
            isOneToOne: false
            referencedRelation: "districts"
            referencedColumns: ["id"]
          },
        ]
      }
      academic_assessment_responses: {
        Row: {
          answer: NonNullable<Json>
          attempt_id: string
          awarded_points: number | null
          created_at: string
          feedback: string | null
          id: string
          is_correct: boolean | null
          question_id: string
          reviewed_at: string | null
          reviewed_by: string | null
        }
        ComputedFields: never
        Insert: {
          answer: NonNullable<Json>
          attempt_id: string
          awarded_points?: number | null
          created_at?: string
          feedback?: string | null
          id?: string
          is_correct?: boolean | null
          question_id: string
          reviewed_at?: string | null
          reviewed_by?: string | null
        }
        Update: {
          answer?: NonNullable<Json>
          attempt_id?: string
          awarded_points?: number | null
          created_at?: string
          feedback?: string | null
          id?: string
          is_correct?: boolean | null
          question_id?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "academic_assessment_responses_attempt_id_fkey"
            columns: ["attempt_id"]
            isOneToOne: false
            referencedRelation: "academic_assessment_attempts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "academic_assessment_responses_question_id_fkey"
            columns: ["question_id"]
            isOneToOne: false
            referencedRelation: "academic_assessment_questions"
            referencedColumns: ["id"]
          },
        ]
      }
      academic_assessments: {
        Row: {
          grade_weight: number
          assessment_type: string
          course_id: string
          created_at: string
          created_by: string | null
          district_id: string
          id: string
          instructions: string | null
          lesson_id: string | null
          max_attempts: number | null
          passing_score: number
          published_at: string | null
          status: string
          time_limit_minutes: number | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          grade_weight?: number
          assessment_type: string
          course_id: string
          created_at?: string
          created_by?: string | null
          district_id: string
          id?: string
          instructions?: string | null
          lesson_id?: string | null
          max_attempts?: number | null
          passing_score?: number
          published_at?: string | null
          status?: string
          time_limit_minutes?: number | null
          title: string
          updated_at?: string
        }
        Update: {
          grade_weight?: number
          assessment_type?: string
          course_id?: string
          created_at?: string
          created_by?: string | null
          district_id?: string
          id?: string
          instructions?: string | null
          lesson_id?: string | null
          max_attempts?: number | null
          passing_score?: number
          published_at?: string | null
          status?: string
          time_limit_minutes?: number | null
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "academic_assessments_course_district_fk"
            columns: ["course_id", "district_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id", "district_id"]
          },
          {
            foreignKeyName: "academic_assessments_district_id_fkey"
            columns: ["district_id"]
            isOneToOne: false
            referencedRelation: "districts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "academic_assessments_lesson_district_fk"
            columns: ["lesson_id", "district_id"]
            isOneToOne: false
            referencedRelation: "lessons"
            referencedColumns: ["id", "district_id"]
          },
        ]
      }
      academic_catalog_events: {
        Row: {
          action: string
          actor_id: string | null
          after_data: Json | null
          before_data: Json | null
          created_at: string
          district_id: string
          entity_id: string
          entity_type: string
          id: string
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_id?: string | null
          after_data?: Json | null
          before_data?: Json | null
          created_at?: string
          district_id: string
          entity_id: string
          entity_type: string
          id?: string
        }
        Update: {
          action?: string
          actor_id?: string | null
          after_data?: Json | null
          before_data?: Json | null
          created_at?: string
          district_id?: string
          entity_id?: string
          entity_type?: string
          id?: string
        }
        Relationships: [
          {
            foreignKeyName: "academic_catalog_events_actor_id_fkey"
            columns: ["actor_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "academic_catalog_events_district_id_fkey"
            columns: ["district_id"]
            isOneToOne: false
            referencedRelation: "districts"
            referencedColumns: ["id"]
          },
        ]
      }
      academic_course_tutor_assignments: {
        Row: {
          assigned_at: string
          assigned_by: string
          course_id: string
          district_id: string
          id: string
          notes: string | null
          revoked_at: string | null
          revoked_by: string | null
          status: string
          tutor_user_id: string
        }
        ComputedFields: never
        Insert: {
          assigned_at?: string
          assigned_by: string
          course_id: string
          district_id: string
          id?: string
          notes?: string | null
          revoked_at?: string | null
          revoked_by?: string | null
          status?: string
          tutor_user_id: string
        }
        Update: {
          assigned_at?: string
          assigned_by?: string
          course_id?: string
          district_id?: string
          id?: string
          notes?: string | null
          revoked_at?: string | null
          revoked_by?: string | null
          status?: string
          tutor_user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "academic_course_tutor_assignments_assigned_by_fkey"
            columns: ["assigned_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "academic_course_tutor_assignments_course_district_fk"
            columns: ["course_id", "district_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id", "district_id"]
          },
          {
            foreignKeyName: "academic_course_tutor_assignments_revoked_by_fkey"
            columns: ["revoked_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "academic_course_tutor_assignments_tutor_user_id_fkey"
            columns: ["tutor_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      academic_lesson_plans: {
        Row: {
          assessment_strategy: string | null
          closing_activity: string | null
          created_at: string
          created_by: string | null
          description: string | null
          district_id: string
          estimated_minutes: number | null
          homework: string | null
          id: string
          learning_outcomes: string[]
          lesson_development: string | null
          lesson_id: string
          opening_activity: string | null
          planned_for: string | null
          review_feedback: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          session_title: string
          status: string
          target_audience: string | null
          teaching_method: string | null
          topic: string
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          assessment_strategy?: string | null
          closing_activity?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          district_id: string
          estimated_minutes?: number | null
          homework?: string | null
          id?: string
          learning_outcomes?: string[]
          lesson_development?: string | null
          lesson_id: string
          opening_activity?: string | null
          planned_for?: string | null
          review_feedback?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          session_title: string
          status?: string
          target_audience?: string | null
          teaching_method?: string | null
          topic: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          assessment_strategy?: string | null
          closing_activity?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          district_id?: string
          estimated_minutes?: number | null
          homework?: string | null
          id?: string
          learning_outcomes?: string[]
          lesson_development?: string | null
          lesson_id?: string
          opening_activity?: string | null
          planned_for?: string | null
          review_feedback?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          session_title?: string
          status?: string
          target_audience?: string | null
          teaching_method?: string | null
          topic?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "academic_lesson_plans_district_id_fkey"
            columns: ["district_id"]
            isOneToOne: false
            referencedRelation: "districts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "academic_lesson_plans_lesson_district_fk"
            columns: ["lesson_id", "district_id"]
            isOneToOne: false
            referencedRelation: "lessons"
            referencedColumns: ["id", "district_id"]
          },
          {
            foreignKeyName: "academic_lesson_plans_lesson_id_fkey"
            columns: ["lesson_id"]
            isOneToOne: true
            referencedRelation: "lessons"
            referencedColumns: ["id"]
          },
        ]
      }
      academic_library_categories: {
        Row: {
          created_at: string
          created_by: string
          district_id: string
          id: string
          name: string
          slug: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by: string
          district_id: string
          id?: string
          name: string
          slug: string
        }
        Update: {
          created_at?: string
          created_by?: string
          district_id?: string
          id?: string
          name?: string
          slug?: string
        }
        Relationships: [
          {
            foreignKeyName: "academic_library_categories_district_id_fkey"
            columns: ["district_id"]
            isOneToOne: false
            referencedRelation: "districts"
            referencedColumns: ["id"]
          },
        ]
      }
      academic_library_resources: {
        Row: {
          category_id: string
          content: string | null
          course_id: string | null
          created_at: string
          created_by: string
          description: string
          district_id: string
          external_url: string | null
          id: string
          mime_type: string | null
          published_at: string | null
          resource_type: string
          size_bytes: number | null
          status: string
          storage_path: string | null
          title: string
          updated_at: string
          uploaded_by: string | null
          version_label: string
          version_parent_id: string | null
        }
        ComputedFields: never
        Insert: {
          category_id: string
          content?: string | null
          course_id?: string | null
          created_at?: string
          created_by: string
          description: string
          district_id: string
          external_url?: string | null
          id?: string
          mime_type?: string | null
          published_at?: string | null
          resource_type: string
          size_bytes?: number | null
          status?: string
          storage_path?: string | null
          title: string
          updated_at?: string
          uploaded_by?: string | null
          version_label?: string
          version_parent_id?: string | null
        }
        Update: {
          category_id?: string
          content?: string | null
          course_id?: string | null
          created_at?: string
          created_by?: string
          description?: string
          district_id?: string
          external_url?: string | null
          id?: string
          mime_type?: string | null
          published_at?: string | null
          resource_type?: string
          size_bytes?: number | null
          status?: string
          storage_path?: string | null
          title?: string
          updated_at?: string
          uploaded_by?: string | null
          version_label?: string
          version_parent_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "academic_library_resources_category_fk"
            columns: ["category_id", "district_id"]
            isOneToOne: false
            referencedRelation: "academic_library_categories"
            referencedColumns: ["id", "district_id"]
          },
          {
            foreignKeyName: "academic_library_resources_course_fk"
            columns: ["course_id", "district_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id", "district_id"]
          },
          {
            foreignKeyName: "academic_library_resources_district_id_fkey"
            columns: ["district_id"]
            isOneToOne: false
            referencedRelation: "districts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "academic_library_resources_parent_fk"
            columns: ["version_parent_id", "district_id"]
            isOneToOne: false
            referencedRelation: "academic_library_resources"
            referencedColumns: ["id", "district_id"]
          },
        ]
      }
      academic_programs: {
        Row: {
          archived_at: string | null
          code: string
          created_at: string
          created_by: string | null
          description: string | null
          district_id: string
          id: string
          published_at: string | null
          sort_order: number
          status: string
          title: string
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          archived_at?: string | null
          code: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          district_id: string
          id?: string
          published_at?: string | null
          sort_order?: number
          status?: string
          title: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          archived_at?: string | null
          code?: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          district_id?: string
          id?: string
          published_at?: string | null
          sort_order?: number
          status?: string
          title?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "academic_programs_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "academic_programs_district_id_fkey"
            columns: ["district_id"]
            isOneToOne: false
            referencedRelation: "districts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "academic_programs_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      academic_tutor_student_notes: {
        Row: {
          author_user_id: string
          course_id: string
          created_at: string
          district_id: string
          enrollment_id: string
          id: string
          note: string
          student_id: string
        }
        ComputedFields: never
        Insert: {
          author_user_id: string
          course_id: string
          created_at?: string
          district_id: string
          enrollment_id: string
          id?: string
          note: string
          student_id: string
        }
        Update: {
          author_user_id?: string
          course_id?: string
          created_at?: string
          district_id?: string
          enrollment_id?: string
          id?: string
          note?: string
          student_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "academic_tutor_student_notes_author_user_id_fkey"
            columns: ["author_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "academic_tutor_student_notes_course_district_fk"
            columns: ["course_id", "district_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id", "district_id"]
          },
          {
            foreignKeyName: "academic_tutor_student_notes_enrollment_id_fkey"
            columns: ["enrollment_id"]
            isOneToOne: false
            referencedRelation: "course_enrollments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "academic_tutor_student_notes_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      area_memberships: {
        Row: {
          area_id: string
          created_at: string
          district_id: string
          id: string
          membership_id: string
          position: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          area_id: string
          created_at?: string
          district_id: string
          id?: string
          membership_id: string
          position?: string | null
          status?: string
        }
        Update: {
          area_id?: string
          created_at?: string
          district_id?: string
          id?: string
          membership_id?: string
          position?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "area_memberships_area_id_fkey"
            columns: ["area_id"]
            isOneToOne: false
            referencedRelation: "areas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "area_memberships_district_id_fkey"
            columns: ["district_id"]
            isOneToOne: false
            referencedRelation: "districts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "area_memberships_membership_id_fkey"
            columns: ["membership_id"]
            isOneToOne: false
            referencedRelation: "memberships"
            referencedColumns: ["id"]
          },
        ]
      }
      areas: {
        Row: {
          created_at: string
          description: string | null
          id: string
          name: string
          status: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          name: string
          status?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          name?: string
          status?: string
        }
        Relationships: []
      }
      congregations: {
        Row: {
          address: string | null
          city: string | null
          code: string | null
          created_at: string
          district_id: string
          id: string
          name: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          city?: string | null
          code?: string | null
          created_at?: string
          district_id: string
          id?: string
          name: string
          status?: string
          updated_at?: string
        }
        Update: {
          address?: string | null
          city?: string | null
          code?: string | null
          created_at?: string
          district_id?: string
          id?: string
          name?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "congregations_district_id_fkey"
            columns: ["district_id"]
            isOneToOne: false
            referencedRelation: "districts"
            referencedColumns: ["id"]
          },
        ]
      }
      course_enrollments: {
        Row: {
          completed_at: string | null
          course_id: string
          created_at: string
          district_id: string
          enrolled_at: string
          id: string
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          course_id: string
          created_at?: string
          district_id: string
          enrolled_at?: string
          id?: string
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          completed_at?: string | null
          course_id?: string
          created_at?: string
          district_id?: string
          enrolled_at?: string
          id?: string
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "course_enrollments_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "course_enrollments_district_id_fkey"
            columns: ["district_id"]
            isOneToOne: false
            referencedRelation: "districts"
            referencedColumns: ["id"]
          },
        ]
      }
      course_modules: {
        Row: {
          archived_at: string | null
          course_id: string
          created_at: string
          created_by: string | null
          description: string | null
          district_id: string
          id: string
          published_at: string | null
          sort_order: number
          status: string
          title: string
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          archived_at?: string | null
          course_id: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          district_id: string
          id?: string
          published_at?: string | null
          sort_order?: number
          status?: string
          title: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          archived_at?: string | null
          course_id?: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          district_id?: string
          id?: string
          published_at?: string | null
          sort_order?: number
          status?: string
          title?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "course_modules_course_same_district_fkey"
            columns: ["course_id", "district_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id", "district_id"]
          },
          {
            foreignKeyName: "course_modules_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "course_modules_district_id_fkey"
            columns: ["district_id"]
            isOneToOne: false
            referencedRelation: "districts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "course_modules_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      courses: {
        Row: {
          prerequisite_codes: string[]
          archived_at: string | null
          code: string
          created_at: string
          created_by: string | null
          description: string | null
          district_id: string
          estimated_minutes: number | null
          id: string
          level: string | null
          program_id: string
          published_at: string | null
          sort_order: number
          status: string
          title: string
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          prerequisite_codes?: string[]
          archived_at?: string | null
          code: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          district_id: string
          estimated_minutes?: number | null
          id?: string
          level?: string | null
          program_id: string
          published_at?: string | null
          sort_order?: number
          status?: string
          title: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          prerequisite_codes?: string[]
          archived_at?: string | null
          code?: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          district_id?: string
          estimated_minutes?: number | null
          id?: string
          level?: string | null
          program_id?: string
          published_at?: string | null
          sort_order?: number
          status?: string
          title?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "courses_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "courses_district_id_fkey"
            columns: ["district_id"]
            isOneToOne: false
            referencedRelation: "districts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "courses_program_same_district_fkey"
            columns: ["program_id", "district_id"]
            isOneToOne: false
            referencedRelation: "academic_programs"
            referencedColumns: ["id", "district_id"]
          },
          {
            foreignKeyName: "courses_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      curriculum_versions: {
        Row: {
          change_summary: string | null
          course_id: string
          created_at: string
          created_by: string | null
          district_id: string
          id: string
          published_at: string | null
          snapshot: NonNullable<Json>
          status: string
          version_number: number
        }
        ComputedFields: never
        Insert: {
          change_summary?: string | null
          course_id: string
          created_at?: string
          created_by?: string | null
          district_id: string
          id?: string
          published_at?: string | null
          snapshot: NonNullable<Json>
          status?: string
          version_number: number
        }
        Update: {
          change_summary?: string | null
          course_id?: string
          created_at?: string
          created_by?: string | null
          district_id?: string
          id?: string
          published_at?: string | null
          snapshot?: NonNullable<Json>
          status?: string
          version_number?: number
        }
        Relationships: [
          {
            foreignKeyName: "curriculum_versions_course_same_district_fkey"
            columns: ["course_id", "district_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id", "district_id"]
          },
          {
            foreignKeyName: "curriculum_versions_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "curriculum_versions_district_id_fkey"
            columns: ["district_id"]
            isOneToOne: false
            referencedRelation: "districts"
            referencedColumns: ["id"]
          },
        ]
      }
      districts: {
        Row: {
          code: string
          created_at: string
          description: string | null
          id: string
          name: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          code: string
          created_at?: string
          description?: string | null
          id?: string
          name: string
          status?: string
          updated_at?: string
        }
        Update: {
          code?: string
          created_at?: string
          description?: string | null
          id?: string
          name?: string
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      invitation_notifications: {
        Row: {
          attempts: number
          created_at: string
          error_message: string | null
          id: string
          invitation_request_id: string
          last_attempt_at: string | null
          next_attempt_at: string
          notification_type: string
          processing_started_at: string | null
          provider_message_id: string | null
          recipient_email: string
          sent_at: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          created_at?: string
          error_message?: string | null
          id?: string
          invitation_request_id: string
          last_attempt_at?: string | null
          next_attempt_at?: string
          notification_type: string
          processing_started_at?: string | null
          provider_message_id?: string | null
          recipient_email: string
          sent_at?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          attempts?: number
          created_at?: string
          error_message?: string | null
          id?: string
          invitation_request_id?: string
          last_attempt_at?: string | null
          next_attempt_at?: string
          notification_type?: string
          processing_started_at?: string | null
          provider_message_id?: string | null
          recipient_email?: string
          sent_at?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "invitation_notifications_invitation_request_id_fkey"
            columns: ["invitation_request_id"]
            isOneToOne: false
            referencedRelation: "invitation_requests"
            referencedColumns: ["id"]
          },
        ]
      }
      invitation_requests: {
        Row: {
          date_of_birth: string | null
          decision_note: string | null
          email: string
          full_name: string
          id: string
          invitation_id: string
          phone: string | null
          requested_at: string
          requested_congregation_id: string | null
          requested_role_id: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          status: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          date_of_birth?: string | null
          decision_note?: string | null
          email: string
          full_name: string
          id?: string
          invitation_id: string
          phone?: string | null
          requested_at?: string
          requested_congregation_id?: string | null
          requested_role_id?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          user_id?: string | null
        }
        Update: {
          date_of_birth?: string | null
          decision_note?: string | null
          email?: string
          full_name?: string
          id?: string
          invitation_id?: string
          phone?: string | null
          requested_at?: string
          requested_congregation_id?: string | null
          requested_role_id?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "invitation_requests_invitation_id_fkey"
            columns: ["invitation_id"]
            isOneToOne: false
            referencedRelation: "invitations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invitation_requests_requested_congregation_fkey"
            columns: ["requested_congregation_id"]
            isOneToOne: false
            referencedRelation: "congregations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invitation_requests_requested_role_fkey"
            columns: ["requested_role_id"]
            isOneToOne: false
            referencedRelation: "roles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invitation_requests_reviewed_by_fkey"
            columns: ["reviewed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      invitations: {
        Row: {
          accepted_at: string | null
          area_id: string | null
          congregation_id: string | null
          created_at: string
          district_id: string | null
          email: string | null
          expires_at: string
          id: string
          invitation_type: string
          invited_by: string | null
          revoked_at: string | null
          role_id: string
          token_hash: string
        }
        ComputedFields: never
        Insert: {
          accepted_at?: string | null
          area_id?: string | null
          congregation_id?: string | null
          created_at?: string
          district_id?: string | null
          email?: string | null
          expires_at: string
          id?: string
          invitation_type?: string
          invited_by?: string | null
          revoked_at?: string | null
          role_id: string
          token_hash: string
        }
        Update: {
          accepted_at?: string | null
          area_id?: string | null
          congregation_id?: string | null
          created_at?: string
          district_id?: string | null
          email?: string | null
          expires_at?: string
          id?: string
          invitation_type?: string
          invited_by?: string | null
          revoked_at?: string | null
          role_id?: string
          token_hash?: string
        }
        Relationships: [
          {
            foreignKeyName: "invitations_area_id_fkey"
            columns: ["area_id"]
            isOneToOne: false
            referencedRelation: "areas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invitations_congregation_id_fkey"
            columns: ["congregation_id"]
            isOneToOne: false
            referencedRelation: "congregations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invitations_district_id_fkey"
            columns: ["district_id"]
            isOneToOne: false
            referencedRelation: "districts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invitations_invited_by_fkey"
            columns: ["invited_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invitations_role_id_fkey"
            columns: ["role_id"]
            isOneToOne: false
            referencedRelation: "roles"
            referencedColumns: ["id"]
          },
        ]
      }
      lesson_materials: {
        Row: {
          content: string | null
          created_at: string
          description: string | null
          district_id: string
          external_url: string | null
          id: string
          lesson_id: string
          material_type: string
          mime_type: string | null
          size_bytes: number | null
          sort_order: number
          status: string
          storage_path: string | null
          title: string
          updated_at: string
          uploaded_by: string | null
        }
        ComputedFields: never
        Insert: {
          content?: string | null
          created_at?: string
          description?: string | null
          district_id: string
          external_url?: string | null
          id?: string
          lesson_id: string
          material_type: string
          mime_type?: string | null
          size_bytes?: number | null
          sort_order?: number
          status?: string
          storage_path?: string | null
          title: string
          updated_at?: string
          uploaded_by?: string | null
        }
        Update: {
          content?: string | null
          created_at?: string
          description?: string | null
          district_id?: string
          external_url?: string | null
          id?: string
          lesson_id?: string
          material_type?: string
          mime_type?: string | null
          size_bytes?: number | null
          sort_order?: number
          status?: string
          storage_path?: string | null
          title?: string
          updated_at?: string
          uploaded_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "lesson_materials_district_id_fkey"
            columns: ["district_id"]
            isOneToOne: false
            referencedRelation: "districts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lesson_materials_lesson_district_fk"
            columns: ["lesson_id", "district_id"]
            isOneToOne: false
            referencedRelation: "lessons"
            referencedColumns: ["id", "district_id"]
          },
          {
            foreignKeyName: "lesson_materials_lesson_id_fkey"
            columns: ["lesson_id"]
            isOneToOne: false
            referencedRelation: "lessons"
            referencedColumns: ["id"]
          },
        ]
      }
      lesson_progress: {
        Row: {
          completed_at: string | null
          enrollment_id: string
          id: string
          last_position_seconds: number
          lesson_id: string
          started_at: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          enrollment_id: string
          id?: string
          last_position_seconds?: number
          lesson_id: string
          started_at?: string
          status?: string
          updated_at?: string
        }
        Update: {
          completed_at?: string | null
          enrollment_id?: string
          id?: string
          last_position_seconds?: number
          lesson_id?: string
          started_at?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "lesson_progress_enrollment_id_fkey"
            columns: ["enrollment_id"]
            isOneToOne: false
            referencedRelation: "course_enrollments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lesson_progress_lesson_id_fkey"
            columns: ["lesson_id"]
            isOneToOne: false
            referencedRelation: "lessons"
            referencedColumns: ["id"]
          },
        ]
      }
      lessons: {
        Row: {
          archived_at: string | null
          content: NonNullable<Json>
          created_at: string
          created_by: string | null
          district_id: string
          estimated_minutes: number | null
          id: string
          module_id: string
          objectives: string[]
          published_at: string | null
          sort_order: number
          status: string
          summary: string | null
          title: string
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          archived_at?: string | null
          content?: NonNullable<Json>
          created_at?: string
          created_by?: string | null
          district_id: string
          estimated_minutes?: number | null
          id?: string
          module_id: string
          objectives?: string[]
          published_at?: string | null
          sort_order?: number
          status?: string
          summary?: string | null
          title: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          archived_at?: string | null
          content?: NonNullable<Json>
          created_at?: string
          created_by?: string | null
          district_id?: string
          estimated_minutes?: number | null
          id?: string
          module_id?: string
          objectives?: string[]
          published_at?: string | null
          sort_order?: number
          status?: string
          summary?: string | null
          title?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "lessons_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lessons_district_id_fkey"
            columns: ["district_id"]
            isOneToOne: false
            referencedRelation: "districts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lessons_module_same_district_fkey"
            columns: ["module_id", "district_id"]
            isOneToOne: false
            referencedRelation: "course_modules"
            referencedColumns: ["id", "district_id"]
          },
          {
            foreignKeyName: "lessons_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      membership_transfer_area_reviews: {
        Row: {
          area_id: string
          area_membership_id: string
          created_at: string
          id: string
          observations: string | null
          position_snapshot: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          status: string
          transfer_id: string
        }
        ComputedFields: never
        Insert: {
          area_id: string
          area_membership_id: string
          created_at?: string
          id?: string
          observations?: string | null
          position_snapshot?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          transfer_id: string
        }
        Update: {
          area_id?: string
          area_membership_id?: string
          created_at?: string
          id?: string
          observations?: string | null
          position_snapshot?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          transfer_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "membership_transfer_area_reviews_area_id_fkey"
            columns: ["area_id"]
            isOneToOne: false
            referencedRelation: "areas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "membership_transfer_area_reviews_area_membership_id_fkey"
            columns: ["area_membership_id"]
            isOneToOne: false
            referencedRelation: "area_memberships"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "membership_transfer_area_reviews_reviewed_by_fkey"
            columns: ["reviewed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "membership_transfer_area_reviews_transfer_id_fkey"
            columns: ["transfer_id"]
            isOneToOne: false
            referencedRelation: "membership_transfers"
            referencedColumns: ["id"]
          },
        ]
      }
      membership_transfers: {
        Row: {
          created_at: string
          from_congregation_id: string
          from_district_id: string
          id: string
          membership_id: string
          observations: string | null
          performed_by: string | null
          to_congregation_id: string
          to_district_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          from_congregation_id: string
          from_district_id: string
          id?: string
          membership_id: string
          observations?: string | null
          performed_by?: string | null
          to_congregation_id: string
          to_district_id: string
        }
        Update: {
          created_at?: string
          from_congregation_id?: string
          from_district_id?: string
          id?: string
          membership_id?: string
          observations?: string | null
          performed_by?: string | null
          to_congregation_id?: string
          to_district_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "membership_transfers_from_congregation_id_fkey"
            columns: ["from_congregation_id"]
            isOneToOne: false
            referencedRelation: "congregations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "membership_transfers_from_district_id_fkey"
            columns: ["from_district_id"]
            isOneToOne: false
            referencedRelation: "districts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "membership_transfers_membership_fk"
            columns: ["membership_id"]
            isOneToOne: false
            referencedRelation: "memberships"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "membership_transfers_performed_by_fkey"
            columns: ["performed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "membership_transfers_to_congregation_id_fkey"
            columns: ["to_congregation_id"]
            isOneToOne: false
            referencedRelation: "congregations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "membership_transfers_to_district_id_fkey"
            columns: ["to_district_id"]
            isOneToOne: false
            referencedRelation: "districts"
            referencedColumns: ["id"]
          },
        ]
      }
      memberships: {
        Row: {
          congregation_id: string
          created_at: string
          id: string
          joined_at: string
          member_status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          congregation_id: string
          created_at?: string
          id?: string
          joined_at?: string
          member_status?: string
          user_id: string
        }
        Update: {
          congregation_id?: string
          created_at?: string
          id?: string
          joined_at?: string
          member_status?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "memberships_congregation_id_fkey"
            columns: ["congregation_id"]
            isOneToOne: false
            referencedRelation: "congregations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "memberships_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      onboarding_videos: {
        Row: {
          audience: string
          created_at: string
          created_by: string
          description: string | null
          district_id: string
          id: string
          position: number
          status: string
          title: string
          updated_at: string
          youtube_url: string
        }
        ComputedFields: never
        Insert: {
          audience: string
          created_at?: string
          created_by: string
          description?: string | null
          district_id: string
          id?: string
          position?: number
          status?: string
          title: string
          updated_at?: string
          youtube_url: string
        }
        Update: {
          audience?: string
          created_at?: string
          created_by?: string
          description?: string | null
          district_id?: string
          id?: string
          position?: number
          status?: string
          title?: string
          updated_at?: string
          youtube_url?: string
        }
        Relationships: [
          {
            foreignKeyName: "onboarding_videos_district_id_fkey"
            columns: ["district_id"]
            isOneToOne: false
            referencedRelation: "districts"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_path: string | null
          created_at: string
          full_name: string | null
          id: string
          phone: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          avatar_path?: string | null
          created_at?: string
          full_name?: string | null
          id: string
          phone?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          avatar_path?: string | null
          created_at?: string
          full_name?: string | null
          id?: string
          phone?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      roles: {
        Row: {
          created_at: string
          description: string | null
          id: string
          name: string
          role_key: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          name: string
          role_key: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          name?: string
          role_key?: string
        }
        Relationships: []
      }
      user_role_assignments: {
        Row: {
          assigned_by: string | null
          congregation_id: string | null
          created_at: string
          district_id: string | null
          id: string
          role_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          assigned_by?: string | null
          congregation_id?: string | null
          created_at?: string
          district_id?: string | null
          id?: string
          role_id: string
          user_id: string
        }
        Update: {
          assigned_by?: string | null
          congregation_id?: string | null
          created_at?: string
          district_id?: string | null
          id?: string
          role_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_role_assignments_assigned_by_fkey"
            columns: ["assigned_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_role_assignments_congregation_id_fkey"
            columns: ["congregation_id"]
            isOneToOne: false
            referencedRelation: "congregations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_role_assignments_district_id_fkey"
            columns: ["district_id"]
            isOneToOne: false
            referencedRelation: "districts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_role_assignments_role_id_fkey"
            columns: ["role_id"]
            isOneToOne: false
            referencedRelation: "roles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_role_assignments_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      accept_invitation: { Args: { p_token_hash: string }; Returns: Json }
      activate_approved_invitation: {
        Args: { p_request_id: string }
        Returns: Json
      }
      add_tutor_student_note: {
        Args: { p_enrollment_id: string; p_note: string }
        Returns: string
      }
      can_manage_area: {
        Args: { p_area_id: string; p_district_id: string }
        Returns: boolean
      }
      can_manage_congregation: {
        Args: { p_congregation_id: string }
        Returns: boolean
      }
      can_manage_district: { Args: { p_district_id: string }; Returns: boolean }
      can_manage_profile: { Args: { target_user_id: string }; Returns: boolean }
      can_view_district: { Args: { p_district_id: string }; Returns: boolean }
      can_view_profile: { Args: { target_user_id: string }; Returns: boolean }
      claim_invitation_notifications: {
        Args: { p_batch_size?: number }
        Returns: {
          attempt_number: number
          invitation_request_id: string
          notification_id: string
          notification_type: string
          recipient_email: string
        }[]
      }
      create_district:
        | {
            Args: { p_description?: string; p_name: string }
            Returns: {
              code: string
              created_at: string
              description: string | null
              id: string
              name: string
              status: string
              updated_at: string
            }
            SetofOptions: {
              from: "*"
              to: "districts"
              isOneToOne: true
              isSetofReturn: false
            }
          }
        | {
            Args: { p_code: string; p_description: string; p_name: string }
            Returns: {
              code: string
              created_at: string
              description: string | null
              id: string
              name: string
              status: string
              updated_at: string
            }
            SetofOptions: {
              from: "*"
              to: "districts"
              isOneToOne: true
              isSetofReturn: false
            }
          }
      complete_my_onboarding_video: {
        Args: { p_video_id: string }
        Returns: undefined
      }
      get_course_assessment_answer_keys: {
        Args: { p_course_id: string }
        Returns: Json
      }
      get_course_grade: { Args: { p_enrollment_id: string }; Returns: Json }
      get_course_tutor_candidates: {
        Args: { p_district_id: string }
        Returns: {
          full_name: string
          phone: string
          user_id: string
        }[]
      }
      get_invitation_requests: {
        Args: { p_status?: string }
        Returns: {
          congregation_name: string
          date_of_birth: string
          decision_note: string
          district_id: string
          district_name: string
          email: string
          full_name: string
          invitation_type: string
          phone: string
          request_id: string
          request_status: string
          requested_at: string
          requested_congregation_id: string
          requested_role_id: string
          requested_role_name: string
          reviewed_at: string
        }[]
      }
      get_membership_transfer_area_reviews: {
        Args: { p_status?: string }
        Returns: {
          area_id: string
          area_membership_id: string
          area_name: string
          area_position: string
          from_congregation_name: string
          from_district_name: string
          member_name: string
          member_phone: string
          observations: string
          review_created_at: string
          review_id: string
          review_status: string
          reviewed_at: string
          reviewed_by: string
          reviewer_name: string
          to_congregation_name: string
          to_district_name: string
          transfer_date: string
          transfer_id: string
        }[]
      }
      get_membership_transfer_history: {
        Args: Record<PropertyKey, never>
        Returns: {
          created_at: string
          from_congregation_id: string
          from_congregation_name: string
          from_district_id: string
          from_district_name: string
          member_name: string
          member_phone: string
          membership_id: string
          observations: string
          pending_area_reviews: number
          performed_by: string
          performed_by_name: string
          to_congregation_id: string
          to_congregation_name: string
          to_district_id: string
          to_district_name: string
          total_area_reviews: number
          transfer_id: string
        }[]
      }
      get_lesson_video_people: {
        Args: never
        Returns: {
          full_name: string
          last_activity: string
          person_id: string
          videos: Json
          videos_available: number
          videos_finished: number
          videos_started: number
        }[]
      }
      get_my_onboarding: {
        Args: Record<PropertyKey, never>
        Returns: {
          completed: boolean
          description: string
          id: string
          position: number
          title: string
          youtube_url: string
        }[]
      }
      get_usage_overview: {
        Args: { p_days?: number }
        Returns: Json
      }
      get_usage_people: {
        Args: { p_days?: number }
        Returns: {
          activities_sent: number
          assessments_sent: number
          days_active: number
          full_name: string
          last_seen: string | null
          lessons_completed: number
          minutes: number
          person_id: string
          role_names: string
          top_page: string | null
          visits: number
        }[]
      }
      record_my_lesson_video: {
        Args: { p_finished?: boolean; p_material_id: string }
        Returns: undefined
      }
      record_page_visit: {
        Args: { p_path: string; p_seconds: number; p_session: string }
        Returns: undefined
      }
      set_usage_tracking: {
        Args: { p_enabled: boolean }
        Returns: boolean
      }
      usage_tracking_enabled: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      get_data_consent_summary: {
        Args: { p_version: string }
        Returns: Json
      }
      get_tutor_course_roster: {
        Args: Record<PropertyKey, never>
        Returns: {
          course_id: string
          course_title: string
          enrolled_at: string
          enrollment_id: string
          enrollment_status: string
          student_id: string
          student_name: string
        }[]
      }
      get_tutor_student_academic_detail: {
        Args: { p_student_id: string }
        Returns: Json
      }
      get_tutor_student_notes: { Args: { p_student_id: string }; Returns: Json }
      has_role: {
        Args: { requested_role: string; target_district?: string }
        Returns: boolean
      }
      is_area_coordinator: { Args: { p_area_id: string }; Returns: boolean }
      is_congregation_coordinator: {
        Args: { target_congregation: string }
        Returns: boolean
      }
      is_district_committee_member: {
        Args: { p_district_id: string }
        Returns: boolean
      }
      is_district_coordinator: {
        Args: { target_district: string }
        Returns: boolean
      }
      publish_academic_activity: {
        Args: { p_activity_id: string }
        Returns: number
      }
      publish_academic_assessment: {
        Args: { p_assessment_id: string }
        Returns: string
      }
      publish_academic_course: {
        Args: { p_change_summary?: string; p_course_id: string }
        Returns: string
      }
      reopen_academic_activity_submission: {
        Args: { p_submission_id: string }
        Returns: undefined
      }
      resolve_membership_transfer_area_review: {
        Args: {
          p_decision: string
          p_observations?: string
          p_review_id: string
        }
        Returns: string
      }
      review_academic_activity_submission: {
        Args: {
          p_awarded_points: number
          p_feedback: string
          p_rubric_scores?: Json
          p_status?: string
          p_submission_id: string
        }
        Returns: undefined
      }
      review_academic_assessment_response: {
        Args: {
          p_awarded_points: number
          p_feedback: string
          p_response_id: string
        }
        Returns: Json
      }
      review_invitation_request: {
        Args: {
          p_decision: string
          p_decision_note?: string
          p_request_id: string
        }
        Returns: Json
      }
      save_academic_assessment_question: {
        Args: {
          p_answer_key: Json
          p_assessment_id: string
          p_options: Json
          p_points: number
          p_prompt: string
          p_question_id: string
          p_question_type: string
          p_sort_order: number
        }
        Returns: string
      }
      search_memberships_for_transfer: {
        Args: { p_search: string }
        Returns: {
          active_area_assignments: number
          congregation_id: string
          congregation_name: string
          district_id: string
          district_name: string
          full_name: string
          membership_id: string
          phone: string
        }[]
      }
      start_academic_activity_submission: {
        Args: { p_assignment_id: string }
        Returns: string
      }
      start_academic_assessment_attempt: {
        Args: { p_assessment_id: string }
        Returns: Json
      }
      submit_academic_activity_submission: {
        Args: { p_submission_id: string }
        Returns: undefined
      }
      submit_academic_assessment: {
        Args: { p_answers: Json; p_attempt_id: string }
        Returns: Json
      }
      submit_invitation_request: {
        Args: {
          p_email: string
          p_full_name: string
          p_phone?: string
          p_token_hash: string
        }
        Returns: Json
      }
      submit_invitation_request_v2: {
        Args: {
          p_date_of_birth: string
          p_email: string
          p_full_name: string
          p_phone: string
          p_requested_congregation_id: string
          p_requested_role_id?: string
          p_token_hash: string
        }
        Returns: Json
      }
      transfer_membership: {
        Args: {
          p_membership_id: string
          p_observations?: string
          p_to_congregation_id: string
        }
        Returns: string
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
