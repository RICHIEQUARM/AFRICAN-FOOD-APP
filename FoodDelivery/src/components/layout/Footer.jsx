export default function Footer() {
  return (
    <footer className="footer">
      <div className=" w-full items-center py-8 dark:bg-gray-800 dark:text-white">
        <p className="flex justify-center items-center my-4">
          &copy; {new Date().getFullYear()} Food Delivery. All rights reserved.
        </p>
        <ul className="flex items-center gap-4 justify-center px-4 ">
          <li>
            <a
              href="https://www.facebook.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              Facebook
            </a>
          </li>
          <li>
            <a
              href="https://www.twitter.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              Twitter
            </a>
          </li>
          <li>
            <a
              href="https://www.instagram.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
