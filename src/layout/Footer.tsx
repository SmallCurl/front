import { FaGithub } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';

export const Footer = () => {
  return (
    <footer className='mt-4'>
      <div className='w-full grid grid-cols-3 gap-4'>
        {/* Left links */}
        <div className='flex justify-center md:justify-start col-span-3 md:col-span-1'>
          <a
            className='ml-3 text-gray-500 hover:text-white transition-all duration-300'
            href='https://rehack.xyz'
            target='_blank'
            rel='noopener noreferrer'
          >
            <FaGithub size={24} />
          </a>
          <a
            className='ml-3 text-gray-500 hover:text-white transition-all duration-300'
            href='https://rehack.xyz'
            target='_blank'
            rel='noopener noreferrer'
          >
            <FaXTwitter size={24} />
          </a>
        </div>
        {/* Credits */}
        <div className='text-center col-span-3 md:col-span-1'>
          Developed by{' '}
          <a className='text-cTertiary hover:text-cQuaternary' href='https://rehack.xyz' target='_blank' rel='noreferrer'>
            whymir
          </a>
        </div>
        {/* Copyright */}
      </div>
    </footer>
  );
};
