class TodosController < ApplicationController
  before_action :set_todo, only: [:show, :update, :destroy]

  # GET /todos
  def index
    render json: Todo.all
  end

  # GET /todos/:id
  def show
    render json: @todo
  end

  # POST /todos
  def create
    todo = Todo.new(todo_params)
    if todo.save
      render json: todo, status: :created
    else
      render json: { errors: todo.errors.full_messages }, status: :unprocessable_entity
    end
  end

  # PATCH/PUT /todos/:id
  # def update
  #   if @todo.update(todo_params)
  #     render json: @todo
  #   else
  #     render json: { errors: @todo.errors.full_messages }, status: :unprocessable_entity
  #   end
  # end
  def update
    todo = Todo.find(params[:id])
    if todo.update(todo_params)
      render json: todo, status: :ok
    else
      render json: { error: todo.errors.full_messages }, status: :unprocessable_entity
    end
  end

  # DELETE /todos/:id
  def destroy
    @todo.destroy
    head :no_content
  end

  private

  # Set the Todo object by id
  def set_todo
    @todo = Todo.find(params[:id])
  end

  # Strong parameters, permitting :status instead of :completed
  def todo_params
    params.require(:todo).permit(:title, :description, :status)
  end
end
