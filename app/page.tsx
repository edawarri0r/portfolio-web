import { BlogPosts } from 'app/components/posts'

export default function Page() {
  return (
    <section>
      <h1 className="mb-8 text-3xl font-bold tracking-tighter">
        Hi, I'm Edward 
      </h1>
      <p>
        {`A person still on pursue of knowledge for fullstack developer.`}
      </p>

      <p className="mt-4">
        {`This website is currently a work in progress, the final product is yet to come but this still serve as a personal website `}
      </p>

      <div className="my-8">
        <BlogPosts />
      </div>
    </section>
  )
}
