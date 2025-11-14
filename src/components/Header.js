import React from 'react'
import PropTypes from 'prop-types'
import Button from './Button'

const Header = ({ title }) => {
    const onclick = () => {
        console.log('clicked')
    }
    return (
        <header className='header'>
            <h1>{title}</h1>
            <Button onClick={onclick} color='blue' text='Add' />
        </header>
    )
}
Header.defaultProps = {
    title: 'Task tracker',
}
Header.propTypes = {
    title: PropTypes.string,
}

// const headingstyle = {
//     color: 'blue',
//     backgroundColor:'gray'
// }

export default Header
